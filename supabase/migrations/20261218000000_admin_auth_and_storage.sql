-- Admin allowlist. Add only your Supabase Auth user to this table.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

drop policy if exists "Admins can read their own allowlist entry" on public.admin_users;
create policy "Admins can read their own allowlist entry"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Public image delivery; uploads and file management remain admin-only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-images',
  'portfolio-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins can upload portfolio images" on storage.objects;
create policy "Admins can upload portfolio images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update portfolio images" on storage.objects;
create policy "Admins can update portfolio images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'portfolio-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete portfolio images" on storage.objects;
create policy "Admins can delete portfolio images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-images'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );
