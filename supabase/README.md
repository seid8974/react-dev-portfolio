# Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`, then set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from the project API settings. Never put a secret/service-role key in this Vite app.
3. In the Supabase SQL Editor, run `migrations/20261218000000_admin_auth_and_storage.sql` and `migrations/20261219000000_portfolio_content.sql`.
4. In Supabase Authentication, create your own user. Copy its user UUID from the user details.
5. In the SQL Editor, add only that UUID to the allowlist:

   ```sql
   insert into public.admin_users (user_id)
   values ('YOUR_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```

6. Restart the Vite dev server and visit `/admin/login`. Successful admin sign-in opens `/admin/dashboard`; the existing `/admin/demo` route stays read-only.

The protected dashboard can create, edit, and delete projects, skills, services, and testimonials. On the first admin visit, existing local content is copied into Supabase as the initial content. Public portfolio sections read from Supabase after their section has been initialized, and use the bundled data only as a pre-initialization fallback. Uploaded images use the public `portfolio-images` Storage bucket; only allowlisted admins can upload, update, or delete files. The project image uploader returns a URL that can be pasted into the project editor's Image URL field.
