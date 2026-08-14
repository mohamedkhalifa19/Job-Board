-- Run this once in the Supabase SQL editor (or via `supabase db execute`)
-- to create the storage buckets HireFlow uses and lock them down.

-- Public buckets: avatars, company logos
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('company-logos', 'company-logos', true)
on conflict (id) do nothing;

-- Private bucket: resumes (accessed only via signed URLs generated server-side)
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;

-- Anyone signed in may upload to their own folder (path prefixed with their user id).
create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Avatars are publicly readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload their own company logo"
  on storage.objects for insert
  with check (bucket_id = 'company-logos' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Company logos are publicly readable"
  on storage.objects for select
  using (bucket_id = 'company-logos');

create policy "Users can upload their own resume"
  on storage.objects for insert
  with check (bucket_id = 'resumes' and (storage.foldername(name))[1] = auth.uid()::text);

-- No public select policy for resumes — the app reads them via a
-- signed URL generated server-side with the service role key, so
-- recruiters can view a candidate's resume without the bucket being public.
