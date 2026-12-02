-- Pega este código en Supabase → SQL Editor → Run
create table if not exists solicitudes (
  id         bigint generated always as identity primary key,
  creada_en  timestamptz default now(),
  nombre     text,
  telefono   text,
  email      text,
  servicio   text,
  mensaje    text,
  idioma     text
);

-- Seguridad: sin políticas, solo el servidor (con la service key) puede leer y escribir
alter table solicitudes enable row level security;
