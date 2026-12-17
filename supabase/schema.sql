-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- Who may use the dashboard. Signing up is not enough: the account must be listed here.
create table public.owners (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.owners enable row level security;

create function public.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.owners where user_id = auth.uid())
$$;

-- Text, prices, hours and photo links: one row, readable by everyone.
create table public.content (
  id int primary key default 1 check (id = 1),
  data jsonb not null
);
alter table public.content enable row level security;
create policy "anyone reads" on public.content for select using (true);
create policy "owner adds" on public.content for insert to authenticated with check (public.is_owner());
create policy "owner edits" on public.content for update to authenticated using (public.is_owner()) with check (public.is_owner());

-- Bookings, in Calabar time. Names and numbers are visible to the owner only.
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service text not null,
  price int not null,
  starts_at timestamp not null,
  ends_at timestamp not null,
  status text not null default 'new' check (status in ('new', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  -- Two live bookings can never overlap, even if sent at the same instant.
  constraint no_overlap exclude using gist (tsrange(starts_at, ends_at) with &&) where (status <> 'cancelled')
);
alter table public.bookings enable row level security;
create policy "owner reads" on public.bookings for select to authenticated using (public.is_owner());
create policy "owner updates" on public.bookings for update to authenticated using (public.is_owner()) with check (public.is_owner());

-- Visitors see which times are gone, never who booked them.
create function public.taken_times(p_day date) returns table (start_time text, end_time text)
language sql stable security definer set search_path = '' as $$
  select to_char(starts_at, 'HH24:MI'), to_char(ends_at, 'HH24:MI')
  from public.bookings
  where status <> 'cancelled' and starts_at >= p_day and starts_at < p_day + 1
$$;

-- The only way to make a booking. Price, length and hours come from the saved content.
create function public.book_slot(p_name text, p_phone text, p_service text, p_start timestamp) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_now timestamp := now() at time zone 'Africa/Lagos';
  v_content jsonb;
  v_service jsonb;
  v_hours jsonb;
  v_end timestamp;
begin
  if char_length(trim(p_name)) not between 2 and 80 or p_phone !~ '^[0-9]{7,15}$' then
    raise exception 'details';
  end if;

  select data into v_content from public.content where id = 1;
  select s into v_service from jsonb_array_elements(v_content -> 'services') s where s ->> 'id' = p_service;
  if v_service is null then
    raise exception 'service';
  end if;

  v_hours := v_content -> 'hours' -> extract(dow from p_start)::int;
  v_end := p_start + make_interval(mins => (v_service ->> 'minutes')::int);
  if p_start <= v_now or p_start > v_now + interval '60 days'
     or not (v_hours ->> 'on')::boolean
     or p_start < p_start::date + (v_hours ->> 'open')::time
     or v_end > p_start::date + (v_hours ->> 'close')::time then
    raise exception 'closed';
  end if;

  if (select count(*) from public.bookings
      where phone = p_phone and status <> 'cancelled' and starts_at > v_now) >= 3 then
    raise exception 'limit';
  end if;

  insert into public.bookings (name, phone, service, price, starts_at, ends_at)
  values (trim(p_name), p_phone, v_service ->> 'name', (v_service ->> 'price')::int, p_start, v_end);
exception
  when exclusion_violation then
    raise exception 'taken';
end
$$;

grant select on public.content to anon, authenticated;
grant insert, update on public.content to authenticated;
grant select, update on public.bookings to authenticated;
revoke execute on function public.book_slot, public.taken_times, public.is_owner from public;
grant execute on function public.book_slot, public.taken_times to anon, authenticated;
grant execute on function public.is_owner to anon, authenticated;

-- Photos: anyone can view, only the owner can upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 5242880, array['image/jpeg']);
create policy "owner uploads" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_owner());

-- Afterwards: create the owner's login under Authentication > Users, then run this with her email:
--   insert into public.owners select id from auth.users where email = 'her@email.com';
