# Mis Videojuegos
Aplicación privada en español, HTML/CSS/JavaScript sin compilación, con Supabase y GitHub Pages.

## 1. Base de datos
1. Crea una cuenta y un proyecto en https://supabase.com/.
2. Abre SQL Editor, crea una consulta, pega todo `schema.sql` y ejecútala una sola vez.
3. En Authentication > Providers / Sign In, desactiva el registro de nuevos usuarios (Allow new users to sign up). En Authentication > Users crea manualmente tu usuario con correo y contraseña y confirma el correo si procede.
4. En Connect o Settings > API Keys copia la URL del proyecto y la clave pública publishable (o anon legacy). Pégalas en `config.js`. Nunca uses la clave service_role ni una secret key. Las políticas RLS del SQL restringen los datos al propietario.

## 2. GitHub Pages
1. Crea un repositorio público llamado `mis-videojuegos` en GitHub. El código será público, pero los datos requieren autenticación. No subas contraseñas ni claves privadas.
2. Descomprime el ZIP y sube los archivos de esta carpeta directamente a la raíz del repositorio (index.html debe quedar en la raíz).
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Abre la URL que GitHub muestra cuando finalice el despliegue. Entra con el usuario creado en Supabase. Puedes acceder desde otros dispositivos.

## 3. Alta automática opcional
Regístrate en https://rawg.io/apidocs y obtén una clave API. En Añadir videojuego introduce la clave y el título, pulsa Buscar y selecciona el resultado. La clave queda guardada localmente en ese navegador; no se sube al repositorio. Revisa los términos y límites de RAWG. Las imágenes importadas son fondos de juego, no necesariamente carátulas verticales. Puedes sustituirlas por una URL de portada manualmente. Los datos y lanzamientos se mantienen manualmente; no hay actualización automática de fechas o precios.

## Uso
- Biblioteca: fichas, fechas, formatos, estados, regalos, precio y horas.
- Deseados: prioridad, precio actual y objetivo, enlace; traslado a biblioteca conservando datos.
- Lanzamientos: listado agrupado por mes, cuenta atrás, traslado a deseados o biblioteca.
- Reseñas: positivos, negativos y conclusión. Ocho notas de 0 a 10 en pasos de 0,5. Vacío equivale a no valorado/no aplica; media de notas presentes multiplicada por 10, redondeada a un decimal.
- Ranking: general o por categoría; filtros de consola, género y año de lanzamiento.
- Estadísticas: gastos, horas, estados, consolas y años de adquisición.

Para probar localmente, sirve la carpeta con un servidor HTTP (por ejemplo `python -m http.server 8000` si tienes Python). No abras index.html directamente como archivo local. No requiere npm. La interfaz necesita internet para cargar el cliente Supabase desde esm.sh. El plan gratuito de los servicios está sujeto a sus condiciones y límites.

La privacidad se aplica a los datos, no al código ni a la pantalla de acceso. Haz copias de seguridad de la tabla games desde Supabase. El proyecto no incluye credenciales reales ni despliegue realizado; verifica el acceso con tu cuenta y prueba crear, editar y eliminar un juego tras configurarlo.
