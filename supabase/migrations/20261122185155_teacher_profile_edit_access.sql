
-- Let signed-in users edit only their own permitted profile fields.
-- Role, email, admin status, and school verification fields remain protected.
grant update (full_name, phone) on public.profiles to authenticated;
grant update (state, lga, city, qualification, years_experience, subjects)
  on public.teacher_profiles to authenticated;

create policy "Users update permitted fields on their own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Teachers update their own teaching profile"
  on public.teacher_profiles for update to authenticated
  using (
    (select auth.uid()) = id
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'teacher'
    )
  )
  with check (
    (select auth.uid()) = id
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'teacher'
    )
  );
