-- trigger function (what happens(insert),into where(user_profile), with(new)?)
create function public.handle_new_user()
returns trigger -- always should return a trigger
language plpgsql -- postgres procedural language
security definer -- elevated privileges for the owner of the function 
set search_path = '' -- prevent search path injection attacks
as $$ -- marks the start and the end of function body
begin -- within the begin and end we says what we needs to happens when function runs
    insert into public.user_profiles (id,name,account_type)
    values (
        new.id,
        new.raw_user_meta_data ->> 'name', -- accessing name in user meta data
        new.raw_user_meta_data ->> 'account_type'
    );
    return new; -- row that caused trigger to fire

end;
$$;

-- trigger object (when the function should run, after/before (before or after the data is inserted in the auth.user table))
create trigger on_auth_user_created
    after insert on auth.users 
    for each row 
    execute procedure public.handle_new_user(); 