
-- Keep school profiles readable under their existing RLS policies, but replace
-- broad grants with the exact operations needed for the verification queue.
alter table public.school_profiles
  add column if not exists verification_notes text;

revoke all on table public.school_profiles from anon, authenticated;
grant select on table public.school_profiles to anon, authenticated;
grant update (verification_status, verification_notes)
  on public.school_profiles to authenticated;

create policy "Admins can read schools awaiting verification"
  on public.school_profiles for select to authenticated
  using (exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_admin
  ));

create policy "Admins can update school verification"
  on public.school_profiles for update to authenticated
  using (exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_admin
  ))
  with check (exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_admin
  ));

create table public.school_verification_documents (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.school_profiles(id) on delete cascade,
  document_type text not null check (document_type in ('cac', 'ministry', 'identity', 'other')),
  object_path text not null unique,
  original_filename text not null check (char_length(original_filename) between 1 and 255),
  mime_type text not null check (mime_type in ('application/pdf', 'image/jpeg', 'image/png')),
  file_size integer not null check (file_size between 1 and 10485760),
  created_at timestamptz not null default now(),
  constraint school_verification_path_owned check (split_part(object_path, '/', 1) = school_id::text)
);

alter table public.school_verification_documents enable row level security;
grant select, insert, delete on public.school_verification_documents to authenticated;

create policy "Schools and admins read verification documents"
  on public.school_verification_documents for select to authenticated
  using (
    school_id = (select auth.uid())
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.is_admin
    )
  );

create policy "Schools submit their own verification documents"
  on public.school_verification_documents for insert to authenticated
  with check (
    school_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'school'
    )
  );

create policy "Schools remove their own verification documents"
  on public.school_verification_documents for delete to authenticated
  using (school_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('school-verification', 'school-verification', false, 10485760,
  array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = false,
  file_size_limit = 10485760,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Schools upload their own verification files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'school-verification'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'school'
    )
  );

create policy "Schools and admins read verification files"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'school-verification'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or exists (
        select 1 from public.profiles p
        where p.id = (select auth.uid()) and p.is_admin
      )
    )
  );

create policy "Schools delete their own verification files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'school-verification'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
