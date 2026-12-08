-- 福岡食べログマップ：アプリで削除した店の記録
create table if not exists public.fkmap_hidden (
  path text primary key,
  name text,
  created_at timestamptz not null default now()
);
alter table public.fkmap_hidden enable row level security;
create policy "fkmap_hidden read"   on public.fkmap_hidden for select to anon, authenticated using (true);
create policy "fkmap_hidden insert" on public.fkmap_hidden for insert to anon, authenticated with check (true);
create policy "fkmap_hidden delete" on public.fkmap_hidden for delete to anon, authenticated using (true);
