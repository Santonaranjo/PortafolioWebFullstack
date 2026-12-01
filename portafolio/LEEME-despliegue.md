# Despliegue: formulario de contacto (HU16) y sitio en Netlify (HU06)

## 1. Base de datos (Supabase, plan gratis)
1. Crear una cuenta en https://supabase.com y un proyecto nuevo.
2. Ir a **SQL Editor → New query**, pegar el contenido de `db/contactos.sql` y pulsar **Run**.
3. Ir a **Project Settings → API** y copiar:
   - **Project URL** (ej. `https://xxxx.supabase.co`)
   - **anon public key**

## 2. Sitio en Netlify (plan gratis)
El formulario usa una función de Netlify, así que el sitio debe subirse desde GitHub o con la CLI
(arrastrar la carpeta al navegador no publica las funciones).

**Opción A, con GitHub**
1. Subir la carpeta `portafolio` a un repositorio de GitHub.
2. En Netlify: **Add new site → Import an existing project → GitHub** y elegir el repositorio.
   La configuración ya está en `netlify.toml`, no hay que cambiar nada.

**Opción B, con la CLI** (desde la carpeta `portafolio`)
```
npx netlify-cli login
npx netlify-cli deploy --prod
```

## 3. Variables de entorno
En Netlify: **Site configuration → Environment variables**, agregar:
- `SUPABASE_URL` = Project URL de Supabase
- `SUPABASE_KEY` = anon public key de Supabase

Luego **Deploys → Trigger deploy** para que la función las tome.

## 4. Probar
1. Abrir el sitio, ir a **Contacto** y enviar un mensaje.
2. En Supabase: **Table Editor → contactos** debe aparecer el registro.


