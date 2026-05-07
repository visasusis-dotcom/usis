-- ============================================
-- ESQUEMA INICIAL — Guía Educativa de Inmigración
-- Ejecuta este script completo en:
-- Supabase → SQL Editor → New query → pega → Run
-- ============================================

-- Tabla CASES (perfiles / casos migratorios)
create table if not exists public.cases (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  identification  text not null,
  country         text not null,
  case_name       text not null,
  photo           text,
  active          boolean not null default true,
  progress        smallint not null default 0,
  current_stage   smallint not null default 0,
  birth_date      date,
  case_date       date,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists cases_created_at_idx
  on public.cases (created_at desc);

-- Tabla USERS (credenciales de acceso vinculadas a un caso)
create table if not exists public.users (
  id              uuid primary key default gen_random_uuid(),
  username        text not null unique,
  password_hash   text not null,
  password_salt   text not null,
  code            text not null,
  full_name       text,
  case_id         uuid references public.cases(id) on delete cascade,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists users_username_idx
  on public.users (lower(username));

-- Trigger para mantener updated_at automáticamente
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_touch_cases on public.cases;
create trigger trg_touch_cases
  before update on public.cases
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_touch_users on public.users;
create trigger trg_touch_users
  before update on public.users
  for each row execute function public.touch_updated_at();

-- Activar RLS (las consultas solo se hacen desde el servidor con service key)
alter table public.cases  enable row level security;
alter table public.users  enable row level security;

-- Sin políticas → nadie puede leer/escribir desde el cliente con la
-- publishable key. Todo el acceso se hace desde API routes con la secret key.
