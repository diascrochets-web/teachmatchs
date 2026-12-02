
-- Replace legacy table-wide grants with the exact privileges used by the app.
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.teacher_profiles from anon, authenticated;

grant select on table public.profiles, public.teacher_profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;
grant update (state, lga, city, qualification, years_experience, subjects)
  on public.teacher_profiles to authenticated;
