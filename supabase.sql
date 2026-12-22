create table if not exists booking_times(room text, spot text, t_from text, t_to text, primary key(room,spot));
create table if not exists films(id bigint generated always as identity primary key, platform text not null check (platform in ('netflix','oneplay','bombuj')), title text not null check (char_length(title) between 1 and 80));
create table if not exists events(id bigint generated always as identity primary key, name text not null, starts timestamptz not null, extra text not null, max_people int not null check (max_people>0));
alter table booking_times enable row level security;
alter table films enable row level security;
alter table events enable row level security;
create policy "read times" on booking_times for select using (true);
create policy "read films" on films for select using (true);
create policy "add films" on films for insert with check (true);
create policy "read events" on events for select using (true);
grant select on booking_times, events to anon;
grant select, insert on films to anon;

create or replace function book_time(pw text,p_room text,p_spot text,p_who text,p_from text,p_to text)
returns void language plpgsql security definer set search_path=public as $$
begin
  perform book(pw=>pw,p_room=>p_room,p_spot=>p_spot,p_who=>p_who);
  insert into booking_times values(p_room,p_spot,p_from,p_to)
  on conflict(room,spot) do update set t_from=excluded.t_from,t_to=excluded.t_to;
end $$;

-- heslo se ověří stávající funkcí del_guest (host s id -1 neexistuje)
create or replace function add_event(pw text,p_name text,p_starts timestamptz,p_extra text,p_max int)
returns void language plpgsql security definer set search_path=public as $$
begin
  perform del_guest(pw=>pw,guest_id=>-1);
  insert into events(name,starts,extra,max_people) values(p_name,p_starts,p_extra,p_max);
end $$;
