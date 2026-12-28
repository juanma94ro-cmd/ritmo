-- Ritmo · Pareja. El servidor solo guarda texto cifrado; la clave sale del código y nunca llega aquí.
create schema if not exists ritmo;
revoke all on schema ritmo from public;
create table if not exists ritmo.par(
  id text primary key, wh text not null, d text not null,
  at timestamptz not null default now(), creado timestamptz not null default now(),
  dia date not null default current_date, avisos int not null default 0);
create table if not exists ritmo.sub(
  id text not null references ritmo.par(id) on delete cascade,
  endpoint text not null, claves jsonb not null, creado timestamptz not null default now(),
  primary key(id, endpoint));
create table if not exists ritmo.cfg(k text primary key, v jsonb not null);
alter table ritmo.par enable row level security;
alter table ritmo.sub enable row level security;
alter table ritmo.cfg enable row level security;
