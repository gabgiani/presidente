-- Ejecutar una sola vez en el SQL Editor de Supabase.
create table public.ranking (
  id         bigint generated always as identity primary key,
  name       integer not null check (name >= 0 and name < 40000),
  path       text not null check (path ~ '^[012]{20}$'),
  plan       text not null check (plan ~ '^[012]{20}$'),
  rules      smallint not null check (rules between 1 and 100),
  created_at timestamptz not null default now(),
  unique (rules, name, path, plan)
);

-- El público puede leer y agregar partidas, pero no modificarlas ni borrarlas.
alter table public.ranking enable row level security;
revoke all on public.ranking from anon, authenticated;
grant select on public.ranking to anon;
grant insert (name, path, plan, rules) on public.ranking to anon;
create policy "leer ranking" on public.ranking for select to anon using (true);
create policy "publicar partida" on public.ranking for insert to anon with check (true);
