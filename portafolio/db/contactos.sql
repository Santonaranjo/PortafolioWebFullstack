-- HU16 · Tabla de contactos del portafolio (Supabase / PostgreSQL)
-- Ejecutar una vez en Supabase: SQL Editor → New query → pegar y Run.

create table if not exists public.contactos (
  id          bigint generated always as identity primary key,
  nombre      varchar(100)  not null check (char_length(nombre) between 2 and 100),
  correo      varchar(150)  not null check (correo ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  mensaje     varchar(1000) not null check (char_length(mensaje) between 10 and 1000),
  creado_en   timestamptz   not null default now()
);

-- Seguridad: con la clave pública solo se puede INSERTAR; nadie puede leer, editar ni borrar.
-- Los mensajes se consultan desde el panel de Supabase (Table Editor).
alter table public.contactos enable row level security;
grant insert on public.contactos to anon;

drop policy if exists "insertar contactos" on public.contactos;
create policy "insertar contactos"
  on public.contactos
  for insert
  to anon
  with check (true);

-- Consulta para revisar los mensajes recibidos:
-- select nombre, correo, mensaje, creado_en from public.contactos order by creado_en desc;
