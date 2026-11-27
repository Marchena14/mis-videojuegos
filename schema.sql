create table public.games (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 data jsonb not null,
 created_at timestamptz not null default now()
);
alter table public.games enable row level security;
create policy "Owner only" on public.games for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.games from anon;
grant select, insert, update, delete on public.games to authenticated;
