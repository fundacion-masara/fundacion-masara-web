-- Esquema de la web de la Fundación Masara Karuna.
-- Pegar entero en Supabase → SQL Editor → Run. Es idempotente.
--
-- La web solo INSERTA (con la clave anon). Leer los datos se hace desde el panel
-- de Supabase (Table Editor) o con la service_role key, nunca desde el navegador.

create table if not exists public.mensajes (
  id          bigint generated always as identity primary key,
  creado_en   timestamptz not null default now(),
  nombre      text not null check (char_length(nombre) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 200),
  asunto      text not null check (char_length(asunto) between 1 and 300),
  mensaje     text not null check (char_length(mensaje) between 1 and 5000),
  atendido    boolean not null default false
);

create table if not exists public.colaboraciones (
  id            bigint generated always as identity primary key,
  creado_en     timestamptz not null default now(),
  tipo          text not null default 'voluntariado'
                check (tipo in ('voluntariado', 'empresa', 'centro-educativo', 'entidad')),
  nombre        text not null check (char_length(nombre) between 1 and 200),
  email         text not null check (char_length(email) between 3 and 200),
  telefono      text check (char_length(telefono) <= 50),
  organizacion  text check (char_length(organizacion) <= 200),
  mensaje       text check (char_length(mensaje) <= 5000),
  estado        text not null default 'nuevo'
);

create table if not exists public.suscriptores (
  id         bigint generated always as identity primary key,
  creado_en  timestamptz not null default now(),
  email      text not null unique check (char_length(email) between 3 and 200),
  baja       boolean not null default false
);

alter table public.mensajes       enable row level security;
alter table public.colaboraciones enable row level security;
alter table public.suscriptores   enable row level security;

-- Solo insertar, y solo con los valores por defecto en los campos de gestión.
drop policy if exists "web inserta mensajes" on public.mensajes;
create policy "web inserta mensajes" on public.mensajes
  for insert to anon with check (atendido = false);

drop policy if exists "web inserta colaboraciones" on public.colaboraciones;
create policy "web inserta colaboraciones" on public.colaboraciones
  for insert to anon with check (estado = 'nuevo');

drop policy if exists "web inserta suscriptores" on public.suscriptores;
create policy "web inserta suscriptores" on public.suscriptores
  for insert to anon with check (baja = false);

-- No exponer lectura ni modificación, incluso si existen privilegios por defecto.
revoke all on public.mensajes, public.colaboraciones, public.suscriptores from anon, authenticated;
grant insert (nombre, email, asunto, mensaje) on public.mensajes to anon;
grant insert (tipo, nombre, email, telefono, organizacion, mensaje) on public.colaboraciones to anon;
grant insert (email) on public.suscriptores to anon;
grant usage on sequence public.mensajes_id_seq, public.colaboraciones_id_seq, public.suscriptores_id_seq to anon;
