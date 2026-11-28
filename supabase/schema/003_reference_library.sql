create table public.reference_items (
id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
title text not null check(length(btrim(title)) between 1 and 300), category text not null check(category in ('Training','Rehab','Conditioning','Nutrition','Other')),
author text not null default '', notes text not null default '', link text not null default '',
file_name text, file_path text, archived boolean not null default false,
check ((file_path is null and file_name is null) or (file_name is not null and file_path = user_id::text || '/' || id::text || '.pdf'))
);
create index reference_items_owner_idx on public.reference_items(user_id);
alter table public.reference_items enable row level security;
revoke all on public.reference_items from public,anon,authenticated;
grant select,insert,update,delete on public.reference_items to authenticated;
create policy owner_select on public.reference_items for select to authenticated using ((select auth.uid())=user_id);
create policy owner_insert on public.reference_items for insert to authenticated with check ((select auth.uid())=user_id);
create policy owner_update on public.reference_items for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy owner_delete on public.reference_items for delete to authenticated using ((select auth.uid())=user_id);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values ('jackie-references','jackie-references',false,20971520,array['application/pdf']);
create policy jackie_reference_read on storage.objects for select to authenticated using (bucket_id='jackie-references' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy jackie_reference_insert on storage.objects for insert to authenticated with check (bucket_id='jackie-references' and (storage.foldername(name))[1]=(select auth.uid())::text and array_length(storage.foldername(name),1)=1 and storage.extension(name)='pdf');
