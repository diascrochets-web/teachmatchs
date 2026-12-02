alter table public.teacher_profiles
  add column if not exists lga text;

alter table public.school_profiles
  add column if not exists lga text;

alter table public.jobs
  add column if not exists lga text;

create index if not exists jobs_public_location_idx
  on public.jobs (state, lga, city, created_at desc)
  where status = 'published';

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
begin
  new_role := (new.raw_user_meta_data ->> 'account_type')::public.account_role;
  new_name := nullif(trim(new.raw_user_meta_data ->> 'full_name'), '');
  new_state := nullif(trim(new.raw_user_meta_data ->> 'state'), '');
  new_city := nullif(trim(new.raw_user_meta_data ->> 'city'), '');
  new_lga := nullif(trim(new.raw_user_meta_data ->> 'lga'), '');

  if new_role is null or new_name is null or new_state is null or new_city is null then
    raise exception 'Account type, name, state, and city are required';
  end if;

  insert into public.profiles (id, role, full_name, email, phone)
  values (
    new.id,
    new_role,
    new_name,
    new.email,
    nullif(trim(new.raw_user_meta_data ->> 'phone'), '')
  );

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
    );
  else
    insert into public.school_profiles (id, school_name, school_type, state, lga, city)
    values (
      new.id,
      nullif(trim(new.raw_user_meta_data ->> 'school_name'), ''),
      new.raw_user_meta_data ->> 'school_type',
      new_state,
      new_lga,
      new_city
    );
  end if;

  return new;
end;
$$;
