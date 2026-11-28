-- Private recovery check-ins and issue journal.
create table public.recovery_checkins (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), measured_on date not null, sleep_hours numeric check(sleep_hours between 0 and 24), back_discomfort numeric check(back_discomfort between 0 and 10), energy text check(energy in ('low','normal','high')), notes text not null default '', unique(user_id,measured_on));
create index recovery_checkins_owner_idx on public.recovery_checkins(user_id);
alter table public.recovery_checkins enable row level security;
revoke all on public.recovery_checkins from public, anon, authenticated;
grant select,insert,update,delete on public.recovery_checkins to authenticated;
create policy owner_select on public.recovery_checkins for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.recovery_checkins for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.recovery_checkins for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy owner_delete on public.recovery_checkins for delete to authenticated using ((select auth.uid())=user_id);
create table public.issues (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), opened_on date not null, title text not null check(length(btrim(title))>0), severity numeric check(severity between 0 and 10), context text not null default '', adjustment text not null default '', follow_up text not null default '', status text not null default 'watching' check(status in ('open','watching','resolved')), workout_id uuid, exercise_key text);
create index issues_owner_idx on public.issues(user_id);
alter table public.issues enable row level security;
revoke all on public.issues from public, anon, authenticated;
grant select,insert,update,delete on public.issues to authenticated;
create policy owner_select on public.issues for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.issues for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.issues for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy owner_delete on public.issues for delete to authenticated using ((select auth.uid())=user_id);
