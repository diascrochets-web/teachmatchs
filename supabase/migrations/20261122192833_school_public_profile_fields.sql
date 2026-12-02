
alter table public.school_profiles
  add column if not exists description text not null default '' check (char_length(description) <= 1200),
  add column if not exists website text check (website is null or website ~ '^https://');

grant update (description, website) on public.school_profiles to authenticated;

create policy "Schools update their own public profile details"
  on public.school_profiles for update to authenticated
  using (
    id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'school'
    )
  )
  with check (
    id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'school'
    )
  );
