# EducSex Villa Victoria

Aplicación web escolar de concientización y apoyo juvenil, en tonos verdes suaves, con el logotipo CECyTEM incluido en la cabecera, portada y pie de página.

## Incluye
- Diseño adaptable a móvil y computadora.
- Secciones informativas sobre derechos, proyecto de vida y bienestar.
- Tarjetas de mitos y realidades interactivas.
- Mapa de OpenStreetMap y opción de geolocalización (el navegador solicitará permiso).
- Chat automatizado de orientación educativa (no es chat con personal real).
- Cuestionario con calificación y retroalimentación.
- Inicio de sesión y paneles demostrativos de usuario/administrador.
- Esquema SQL para Supabase (perfiles, centros de salud, estadísticas, resultados y contenidos).
- Logo local en `assets/cecytem-logo.jpg`; no depende de una URL externa para mostrar el logo.

## 1. Ejecutar localmente
1. Descomprime el ZIP.
2. Abre la carpeta `EducSex_Villa_Victoria` en Visual Studio Code.
3. Instala la extensión **Live Server** si aún no la tienes.
4. Abre `index.html`, haz clic derecho y elige **Open with Live Server**.
5. Se abrirá el sitio en el navegador. Requiere internet para Bootstrap, fuentes y mapas externos.

## 2. Probar sin Supabase (demo)
En la ventana de inicio de sesión:
- Usuario: `usuario@educsex.mx`
- Administrador: `admin@educsex.mx`
- Contraseña de demo: `EducSex2026`

Estas cuentas de demostración solo funcionan cuando Supabase **no** está configurado. No las uses como credenciales reales ni publiques el sitio con acceso demo.

## 3. Crear y conectar Supabase
1. Ve a https://supabase.com/ y crea un proyecto nuevo.
2. En el proyecto, abre **SQL Editor** > **New query**.
3. Abre `supabase/schema.sql` de esta carpeta, copia todo el SQL y pégalo en el editor de Supabase.
4. Pulsa **Run** y espera a que indique que terminó sin errores.
5. Abre **Project Settings** > **API** (o la sección de API Keys, según la interfaz).
6. Copia la **Project URL** y la clave pública **anon / publishable**. Nunca copies `service_role` ni una secret key al sitio.
7. Abre `supabase-config.js` y reemplaza los valores vacíos:
   ```js
   window.EDUCSEX_SUPABASE = {
     url: "PEGA_AQUI_TU_PROJECT_URL",
     anonKey: "PEGA_AQUI_TU_ANON_O_PUBLISHABLE_KEY"
   };
   ```
8. Guarda el archivo y recarga el sitio servido por Live Server.
9. En Supabase abre **Authentication** > **Providers** y verifica que **Email** esté habilitado.
10. En **Authentication** > **Users**, crea usuarios de prueba con sus correos y contraseñas.
11. El trigger SQL crea automáticamente cada perfil con rol `usuario`.
12. Para asignar administrador, abre **SQL Editor** y ejecuta (reemplaza el correo):
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (
     select id from auth.users
     where email = 'correo_del_admin@ejemplo.com'
   );
   ```
13. Cierra sesión y prueba iniciar sesión con las cuentas registradas en Supabase. El perfil debe tener el rol `usuario` o `admin`.

## Seguridad
- El esquema habilita Row Level Security (RLS).
- La política de perfiles no permite editar el propio perfil desde la web, para evitar que un usuario se eleve a administrador.
- No agregues `service_role` o claves secretas a `supabase-config.js`.
- El contenido del chat es automatizado, educativo y no sustituye atención médica.
- Antes de publicar, valida estadísticas y centros de salud con fuentes oficiales y agrega aviso de privacidad.
- El acceso administrador se asigna desde Supabase SQL Editor, no desde la interfaz del sitio.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub.
2. Sube **todo el contenido** de esta carpeta (index, CSS, JS, assets, supabase, README).
3. En el repositorio, abre **Settings** > **Pages**.
4. En **Build and deployment**, selecciona `Deploy from a branch`.
5. Selecciona la rama principal (por ejemplo `main`) y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages genere el enlace.
7. Revisa el sitio publicado. La geolocalización normalmente requiere HTTPS; GitHub Pages ofrece HTTPS.

8. Actualización del proyecto EducSex.

