-- Replace OWNER_UUID with the UUID of the artist in Authentication > Users.
create table public.artist (id integer primary key check (id=1), content jsonb not null);
insert into public.artist values (1,'{"name":"SAUBOL","bio":"Музыка • Артист","photo":"","links":[]}');
alter table public.artist enable row level security;
create policy "public read" on public.artist for select to anon, authenticated using (true);
create policy "owner update" on public.artist for update to authenticated using (auth.uid() = 'OWNER_UUID'::uuid) with check (auth.uid() = 'OWNER_UUID'::uuid);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values ('photos','photos',true,2097152,array['image/jpeg','image/png','image/webp']);
create policy "owner upload" on storage.objects for insert to authenticated with check (bucket_id='photos' and auth.uid()='OWNER_UUID'::uuid);
