insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'Sportiva24',
  'Sportiva24',
  false,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Authenticated users can upload article images" on storage.objects;
create policy "Authenticated users can upload article images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'Sportiva24' and name like 'articles/%');

drop policy if exists "Authenticated users can sign article images" on storage.objects;
create policy "Authenticated users can sign article images"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'Sportiva24' and name like 'articles/%');

drop policy if exists "Authenticated users can remove article images" on storage.objects;
create policy "Authenticated users can remove article images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'Sportiva24' and name like 'articles/%');
