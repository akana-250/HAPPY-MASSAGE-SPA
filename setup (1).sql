create table if not exists public.site_admins (email text primary key);
alter table public.site_admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from site_admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')))
$$;
grant execute on function public.is_admin() to anon, authenticated;

create table if not exists public.content (id int primary key check (id = 1), data jsonb not null);
alter table public.content enable row level security;
drop policy if exists content_read on public.content;
create policy content_read on public.content for select to anon, authenticated using (true);
drop policy if exists content_admin on public.content;
create policy content_admin on public.content for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.content to anon, authenticated;
grant insert, update on public.content to authenticated;

create table if not exists public.requests (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('order','service')),
  name text not null check (char_length(name) between 1 and 80),
  phone text not null check (char_length(phone) between 10 and 20),
  details text not null check (char_length(details) between 1 and 2000),
  note text not null default '' check (char_length(note) <= 500),
  done boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.requests enable row level security;
drop policy if exists requests_send on public.requests;
create policy requests_send on public.requests for insert to anon, authenticated with check (done = false);
drop policy if exists requests_admin on public.requests;
create policy requests_admin on public.requests for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.requests from anon, authenticated;
grant insert (kind, name, phone, details, note) on public.requests to anon, authenticated;
grant select, update, delete on public.requests to authenticated;

insert into storage.buckets (id, name, public) values ('media','media',true) on conflict (id) do update set public = true;
drop policy if exists media_admin on storage.objects;
create policy media_admin on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
notify pgrst, 'reload schema';
