create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_role public.account_role;
  new_name text;
  new_state text;
  new_city text;
  new_lga text;
  new_school_name text;
  new_school_type text;
begin
  new_role := (new.raw_user_meta_data ->> 'account_type')::public.account_role;
  new_name := nullif(trim(new.raw_user_meta_data ->> 'full_name'), '');
  new_state := nullif(trim(new.raw_user_meta_data ->> 'state'), '');
  new_city := nullif(trim(new.raw_user_meta_data ->> 'city'), '');
  new_lga := nullif(trim(new.raw_user_meta_data ->> 'lga'), '');
  new_school_name := nullif(trim(new.raw_user_meta_data ->> 'school_name'), '');
  new_school_type := nullif(trim(new.raw_user_meta_data ->> 'school_type'), '');

  -- OAuth users arrive before TeachMatchs-specific onboarding is complete.
  -- Defer profile creation until their role, name, and location are supplied.
  if new_role is null or new_name is null or new_state is null or new_city is null then
    return new;
  end if;
  if new_role = 'school' and (new_school_name is null or new_school_type is null) then
    return new;
  end if;

  insert into public.profiles (id, role, full_name, email, phone)
  values (
    new.id,
    new_role,
    new_name,
    coalesce(new.email, ''),
    nullif(trim(new.raw_user_meta_data ->> 'phone'), '')
  )
  on conflict (id) do nothing;

  if new_role = 'teacher' then
    insert into public.teacher_profiles (id, state, lga, city, qualification, years_experience, subjects)
    values (
      new.id,
      new_state,
      new_lga,
      new_city,
      nullif(trim(new.raw_user_meta_data ->> 'qualification'), ''),
      coalesce(nullif(new.raw_user_meta_data ->> 'years_experience', '')::integer, 0),
      coalesce(array(select jsonb_array_elements_text(new.raw_user_meta_data -> 'subjects')), '{}')
    )
    on conflict (id) do nothing;
  else
    insert into public.school_profiles (id, school_name, school_type, state, lga, city)
    values (new.id, new_school_name, new_school_type, new_state, new_lga, new_city)
    on conflict (id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_metadata_completed on auth.users;
create trigger on_auth_user_metadata_completed
  after update of raw_user_meta_data on auth.users
  for each row
  when (old.raw_user_meta_data is distinct from new.raw_user_meta_data)
  execute procedure public.handle_new_user();
