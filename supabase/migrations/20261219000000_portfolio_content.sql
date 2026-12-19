-- Public portfolio content is readable without sign-in and writable only by allowlisted admins.
create table if not exists public.portfolio_content_sections (
  content_type text primary key check (content_type in ('projects', 'skills', 'services', 'testimonials')),
  initialized_at timestamptz not null default now(),
  seeded boolean not null default false
);

alter table public.portfolio_content_sections
  add column if not exists seeded boolean not null default false;

create table if not exists public.portfolio_content (
  content_type text not null references public.portfolio_content_sections(content_type) on delete cascade,
  id text not null,
  payload jsonb not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (content_type, id)
);

alter table public.portfolio_content_sections enable row level security;
alter table public.portfolio_content enable row level security;

revoke all on public.portfolio_content_sections from anon, authenticated;
revoke all on public.portfolio_content from anon, authenticated;
grant select on public.portfolio_content_sections to anon, authenticated;
grant select on public.portfolio_content to anon, authenticated;
grant insert, update, delete on public.portfolio_content_sections to authenticated;
grant insert, update, delete on public.portfolio_content to authenticated;

drop policy if exists "Anyone can read portfolio content section state" on public.portfolio_content_sections;
create policy "Anyone can read portfolio content section state"
  on public.portfolio_content_sections for select to anon, authenticated
  using (true);

drop policy if exists "Admins can manage portfolio content section state" on public.portfolio_content_sections;
create policy "Admins can manage portfolio content section state"
  on public.portfolio_content_sections for all to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

drop policy if exists "Anyone can read portfolio content" on public.portfolio_content;
create policy "Anyone can read portfolio content"
  on public.portfolio_content for select to anon, authenticated
  using (true);

drop policy if exists "Admins can manage portfolio content" on public.portfolio_content;
create policy "Admins can manage portfolio content"
  on public.portfolio_content for all to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create index if not exists portfolio_content_order_idx
  on public.portfolio_content (content_type, sort_order);
