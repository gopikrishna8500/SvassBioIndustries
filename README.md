# Svaas Bio Industries Website

React, TypeScript and Vite website for Svaas Bio Industries.

## Run locally

1. Install Node.js (current LTS recommended).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Confirm `.env` contains the Supabase project URL and anon/public key:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Start the development server with `npm run dev`.
6. Create a production build with `npm run build`.

## Supabase

The contact enquiry form writes to the `contact_enquiries` table. Apply the SQL migrations in `supabase/migrations/` to the connected Supabase project before using the form in production.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Configure the two `VITE_SUPABASE_*` environment variables in the hosting provider's project settings as well.
