-- Add a content section for the public portfolio statistics.
alter table public.portfolio_content_sections
  drop constraint if exists portfolio_content_sections_content_type_check;

alter table public.portfolio_content_sections
  add constraint portfolio_content_sections_content_type_check
  check (content_type in ('projects', 'skills', 'services', 'testimonials', 'stats'));
