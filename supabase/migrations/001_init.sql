-- 2nd The Ynsight (TYS2) — Supabase PostgreSQL Schema Reference
-- Matches Section 6 of the architecture specification.

-- 1. Cấu hình động
create table if not exists app_config (
  key         text primary key,
  value       text not null,
  updated_at  timestamptz default now()
);

insert into app_config (key, value) values
  ('phase_r1', 'open'), ('phase_r2', 'locked'), ('phase_r3', 'locked'), ('phase_r4', 'locked'),
  ('open_date_r1', ''), ('open_date_r2', ''), ('open_date_r3', ''), ('open_date_r4', ''),
  ('deadline_r1', ''), ('deadline_r2', ''), ('apt_test_url', ''),
  ('show_tagline', 'true'), ('show_result_banner', 'false'), ('show_finalists', 'false')
on conflict (key) do nothing;

-- 2. Hồ sơ người dùng
create table if not exists profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text unique not null,
  candidate_code  text unique not null default ('TYS2-' || upper(substr(md5(random()::text), 1, 5))),
  full_name       text,
  phone           text,
  university      text,
  major_year      text,
  role            text not null default 'contestant' check (role in ('contestant', 'admin')),
  status          text not null default 'registered'
                  check (status in ('registered', 'submitted_r1', 'passed_r1', 'eliminated_r1',
                                    'passed_r2', 'eliminated_r2', 'passed_r3', 'eliminated_r3')),
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- 3. Đơn Vòng 1 (CV + Apt tự xác nhận)
create table if not exists applications (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid unique not null references profiles(id) on delete cascade,
  cv_mode             text not null check (cv_mode in ('upload', 'drive_link')),
  cv_storage_path     text,
  cv_drive_url        text,
  cv_file_name        text,
  extra_info          jsonb default '{}'::jsonb,
  apt_self_confirmed  boolean default false,
  apt_confirmed_at    timestamptz,
  submitted_at        timestamptz default now(),
  updated_at          timestamptz default now(),
  check (
    (cv_mode = 'upload' and cv_storage_path is not null) or
    (cv_mode = 'drive_link' and cv_drive_url is not null)
  )
);

-- 4. Khung giờ phỏng vấn V2
create table if not exists interview_slots (
  id           uuid primary key default gen_random_uuid(),
  slot_date    date not null,
  start_time   time not null,
  end_time     time not null,
  panel_tag    text not null default 'General',
  location     text,
  capacity     int not null check (capacity > 0),
  booked_count int not null default 0 check (booked_count >= 0 and booked_count <= capacity),
  is_active    boolean default true
);

create table if not exists interview_bookings (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid unique not null references profiles(id) on delete cascade,
  slot_id    uuid not null references interview_slots(id) on delete restrict,
  booked_at  timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Đội thi & Đề bài V3 (6 đội × 5 thành viên)
create table if not exists cases (
  id           uuid primary key default gen_random_uuid(),
  code         text unique not null,
  title        text not null,
  content_md   text,
  file_path    text,
  external_url text,
  is_active    boolean default true
);

create table if not exists teams (
  id         uuid primary key default gen_random_uuid(),
  team_code  text unique not null,
  team_name  text not null,
  case_id    uuid references cases(id),
  created_at timestamptz default now()
);

create table if not exists team_members (
  team_id      uuid not null references teams(id) on delete cascade,
  user_id      uuid unique not null references profiles(id) on delete cascade,
  member_order int not null check (member_order between 1 and 5),
  member_label text,
  primary key (team_id, user_id)
);

create table if not exists case_unlocks (
  team_id   uuid primary key references teams(id) on delete cascade,
  opened_by uuid not null references profiles(id),
  opened_at timestamptz default now()
);

-- 6. RPC đặt/đổi slot phỏng vấn (chống race condition)
create or replace function book_interview_slot(p_slot_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_status text; v_phase text; v_old_slot uuid; v_new_cap int; v_new_booked int;
begin
  if v_uid is null then raise exception 'UNAUTHORIZED'; end if;
  select value into v_phase from app_config where key = 'phase_r2';
  if v_phase <> 'open' then raise exception 'PHASE_NOT_OPEN'; end if;
  select status into v_status from profiles where id = v_uid;
  if v_status not in ('passed_r1', 'passed_r2', 'passed_r3') then raise exception 'NOT_ELIGIBLE'; end if;

  select capacity, booked_count into v_new_cap, v_new_booked
  from interview_slots where id = p_slot_id and is_active = true for update;
  if not found then raise exception 'SLOT_NOT_FOUND'; end if;

  select slot_id into v_old_slot from interview_bookings where user_id = v_uid for update;
  if v_old_slot = p_slot_id then
    return jsonb_build_object('ok', true, 'slot_id', p_slot_id, 'changed', false);
  end if;
  if v_new_booked >= v_new_cap then raise exception 'SLOT_FULL'; end if;

  if v_old_slot is not null then
    update interview_slots set booked_count = booked_count - 1 where id = v_old_slot;
    update interview_bookings set slot_id = p_slot_id, updated_at = now() where user_id = v_uid;
  else
    insert into interview_bookings (user_id, slot_id) values (v_uid, p_slot_id);
  end if;
  update interview_slots set booked_count = booked_count + 1 where id = p_slot_id;
  return jsonb_build_object('ok', true, 'slot_id', p_slot_id, 'changed', true);
end;
$$;

-- 7. RPC mở đề V3 (ai trong đội cũng gọi được)
create or replace function unlock_team_case()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_phase text; v_team_id uuid; v_existing record;
begin
  if v_uid is null then raise exception 'UNAUTHORIZED'; end if;
  select value into v_phase from app_config where key = 'phase_r3';
  if v_phase <> 'open' then raise exception 'PHASE_NOT_OPEN'; end if;
  select team_id into v_team_id from team_members where user_id = v_uid;
  if v_team_id is null then raise exception 'NO_TEAM_ASSIGNED'; end if;

  insert into case_unlocks (team_id, opened_by, opened_at)
  values (v_team_id, v_uid, now()) on conflict (team_id) do nothing;

  select * into v_existing from case_unlocks where team_id = v_team_id;
  return jsonb_build_object('ok', true, 'team_id', v_team_id,
                            'opened_by', v_existing.opened_by, 'opened_at', v_existing.opened_at);
end;
$$;
