-- EducSex Villa Victoria | Esquema inicial para Supabase (PostgreSQL)
-- Ejecutar en Supabase > SQL Editor. No guardar contraseñas en estas tablas.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Usuario',
  role text not null default 'usuario' check (role in ('usuario','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.health_centers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  phone text,
  latitude double precision,
  longitude double precision,
  services text,
  verified boolean not null default false,
  source_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.official_statistics (
  id uuid primary key default gen_random_uuid(),
  locality text not null default 'Villa Victoria',
  state text not null default 'Estado de México',
  indicator text not null,
  value numeric,
  unit text,
  reference_year integer not null,
  population_group text,
  source_name text not null,
  source_url text not null,
  notes text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.educational_content (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.health_centers enable row level security;
alter table public.official_statistics enable row level security;
alter table public.quiz_results enable row level security;
alter table public.educational_content enable row level security;

-- Cada usuario puede consultar y actualizar solo su propio perfil.
create policy "profiles_read_own" on public.profiles for select to authenticated
using (auth.uid() = id);
-- No se permite editar perfiles desde el frontend para impedir que alguien cambie su rol.

-- Información pública verificada: lectura para visitantes.
create policy "centers_public_read" on public.health_centers for select
using (verified = true);
create policy "statistics_public_read" on public.official_statistics for select
using (verified = true);
create policy "content_public_read" on public.educational_content for select
using (published = true);

-- Cada usuario autenticado puede insertar y consultar sus propios resultados.
create policy "quiz_insert_own" on public.quiz_results for insert to authenticated
with check (auth.uid() = user_id);
create policy "quiz_read_own" on public.quiz_results for select to authenticated
using (auth.uid() = user_id);

-- Crear perfiles automáticamente al registrarse; el rol siempre inicia como usuario.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name','Usuario'), 'usuario');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- IMPORTANTE: asigna el rol admin manualmente desde el panel seguro de Supabase.
-- No permitas que el usuario cambie su propio rol desde el frontend.
