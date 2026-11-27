import { createClient } from 'npm:@supabase/supabase-js@2';
const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
const reply = (data: unknown, status=200) => new Response(JSON.stringify(data), {status, headers:{...cors,'Content-Type':'application/json'}});
Deno.serve(async req => {
  if(req.method==='OPTIONS') return new Response(null,{headers:cors});
  if(req.method!=='POST') return reply({error:'Método no permitido'},405);
  try {
    const token=req.headers.get('Authorization')?.match(/^Bearer (.+)$/i)?.[1];
    if(!token) return reply({error:'No autorizado'},401);
    const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!);
    const {data:{user},error}=await db.auth.getUser(token);
    if(error||!user) return reply({error:'Sesión inválida. Cierra sesión y vuelve a entrar.'},401);
    const owner=Deno.env.get('RAWG_OWNER_ID');
    if(!owner) return reply({error:'Falta configurar RAWG_OWNER_ID'},503);
    if(user.id!==owner.trim()) return reply({error:'El UID no coincide con RAWG_OWNER_ID'},403);
    const key=Deno.env.get('RAWG_API_KEY');
    if(!key) return reply({error:'RAWG no configurado'},503);
    const body=await req.json();
    const q=typeof body.search==='string'?body.search.trim():'';
    const id=body.id;
    let url: URL;
    if(Number.isSafeInteger(id)&&id>0) url=new URL(`https://api.rawg.io/api/games/${id}`);
    else if(q.length>0&&q.length<=200){url=new URL('https://api.rawg.io/api/games');url.searchParams.set('search',q);url.searchParams.set('page_size','8');}
    else return reply({error:'Búsqueda inválida'},400);
    url.searchParams.set('key',key.trim());
    const res=await fetch(url,{signal:AbortSignal.timeout(15000)});
    if(!res.ok)return reply({error:'Error de RAWG',status:res.status},502);
    const data=await res.json();
    return reply(id?{developers:data.developers??[]}:{results:(data.results??[]).map((r:any)=>({id:r.id,name:r.name,released:r.released,background_image:r.background_image,genres:r.genres,platforms:r.platforms}))});
  } catch {return reply({error:'Error procesando la búsqueda'},500);}
});
