-- Additive migration: preserves existing workouts, programmes and check-ins.
alter table public.recovery_checkins
 add column sleep_quality smallint check (sleep_quality between 1 and 5),
 add column soreness_score smallint check (soreness_score between 0 and 5),
 add column sore_muscles text[] not null default '{}'::text[],
 add column appetite text check (appetite in ('lower','normal','higher','persistent')),
 add column assessed_at timestamptz,
 add constraint recovery_soreness_muscles_check check (
 cardinality(sore_muscles)<=14 and array_position(sore_muscles,null) is null
 and sore_muscles <@ array['Quads','Hamstrings','Glutes','Calves','Lower Back','Upper Back','Lats','Chest','Shoulders','Biceps','Triceps','Forearms','Abdominals','Other']::text[]
 and (cardinality(sore_muscles)=0 or (soreness_score is not null and soreness_score>0))
 );
create table public.nutrition_meals (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 journal_date date not null,
 meal_time time without time zone,
 category text not null check (category in ('Breakfast','Lunch','Dinner','Snack','Protein Shake','Other')),
 description text not null check (length(btrim(description)) between 1 and 5000 and length(description)<=5000),
 portion text not null default '' check(length(portion)<=1000),
 protein_g numeric check(protein_g>=0 and protein_g<=1000),
 deleted_at timestamptz
);
create index nutrition_meals_owner_date_idx on public.nutrition_meals(user_id,journal_date);
create table public.meal_favourites (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 name text not null check (length(btrim(name)) between 1 and 200 and length(name)<=200),
 category text not null check (category in ('Breakfast','Lunch','Dinner','Snack','Protein Shake','Other')),
 description text not null check (length(btrim(description)) between 1 and 5000 and length(description)<=5000),
 portion text not null default '' check(length(portion)<=1000),
 protein_g numeric check(protein_g>=0 and protein_g<=1000),
 deleted_at timestamptz
);
create index meal_favourites_owner_idx on public.meal_favourites(user_id);
create table public.nutrition_days (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 journal_date date not null,
 observation text not null default '' check(length(observation)<=10000),
 completed_at timestamptz,
 unique(user_id,journal_date)
);
alter table public.nutrition_meals enable row level security;
revoke all on public.nutrition_meals from public,anon,authenticated;
grant select,insert,update on public.nutrition_meals to authenticated;
create policy owner_select on public.nutrition_meals for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.nutrition_meals for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.nutrition_meals for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
alter table public.meal_favourites enable row level security;
revoke all on public.meal_favourites from public,anon,authenticated;
grant select,insert,update on public.meal_favourites to authenticated;
create policy owner_select on public.meal_favourites for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.meal_favourites for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.meal_favourites for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
alter table public.nutrition_days enable row level security;
revoke all on public.nutrition_days from public,anon,authenticated;
grant select,insert,update on public.nutrition_days to authenticated;
create policy owner_select on public.nutrition_days for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.nutrition_days for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.nutrition_days for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
-- Delete uses a synced tombstone, not a hard delete; no client delete grant.
