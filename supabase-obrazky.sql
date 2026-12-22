alter table events add column if not exists image text;
drop function if exists add_event(text,text,timestamptz,text,int);
create or replace function add_event(pw text,p_name text,p_starts timestamptz,p_extra text,p_max int,p_img text)
returns void language plpgsql security definer set search_path=public as $$
begin
  perform del_guest(pw=>pw,guest_id=>-1);
  insert into events(name,starts,extra,max_people,image) values(p_name,p_starts,p_extra,p_max,p_img);
end $$;
