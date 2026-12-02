create policy "Anyone can view approved schools"
  on public.school_profiles for select to anon
  using (verification_status = 'approved');
