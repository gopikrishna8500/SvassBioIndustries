/*
# Create contact enquiry inbox

1. New Tables
- `contact_enquiries`
- `id` (uuid, primary key) — unique identifier for each enquiry.
- `name` (text) — visitor name, required and length-limited.
- `company_name` (text) — optional company name, length-limited.
- `phone` (text) — visitor phone number, required and length-limited.
- `email` (text) — visitor email address, required and length-limited.
- `size_weight` (text) — requested bag size or weight, required and length-limited.
- `quantity` (text) — requested quantity, required and length-limited.
- `requirements` (text) — enquiry details, required and length-limited.
- `consent` (boolean) — records that the visitor agreed to be contacted.
- `created_at` (timestamptz) — submission time.

2. Security
- Enable row level security on `contact_enquiries`.
- Allow the public enquiry form to INSERT submissions as `anon` or `authenticated`.
- Do not grant public SELECT, UPDATE, or DELETE access; submitted enquiries are private.
- Add separate policies for all four CRUD operations, with read and mutation policies outside INSERT denied.

3. Important Notes
- This is a single-tenant, no-sign-in enquiry inbox.
- The browser only needs INSERT access; future internal review access can be added separately.
- Validation constraints reject blank, oversized, or non-consented submissions at the database boundary.
*/

CREATE TABLE IF NOT EXISTS public.contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  company_name text CHECK (company_name IS NULL OR char_length(btrim(company_name)) BETWEEN 1 AND 160),
  phone text NOT NULL CHECK (char_length(btrim(phone)) BETWEEN 7 AND 40),
  email text NOT NULL CHECK (char_length(btrim(email)) BETWEEN 5 AND 254 AND position('@' IN email) > 1),
  size_weight text NOT NULL CHECK (char_length(btrim(size_weight)) BETWEEN 1 AND 160),
  quantity text NOT NULL CHECK (char_length(btrim(quantity)) BETWEEN 1 AND 80),
  requirements text NOT NULL CHECK (char_length(btrim(requirements)) BETWEEN 1 AND 2000),
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact enquiries" ON public.contact_enquiries;
CREATE POLICY "Public can submit contact enquiries"
ON public.contact_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (consent = true);

DROP POLICY IF EXISTS "Public cannot read contact enquiries" ON public.contact_enquiries;
CREATE POLICY "Public cannot read contact enquiries"
ON public.contact_enquiries FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update contact enquiries" ON public.contact_enquiries;
CREATE POLICY "Public cannot update contact enquiries"
ON public.contact_enquiries FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact enquiries" ON public.contact_enquiries;
CREATE POLICY "Public cannot delete contact enquiries"
ON public.contact_enquiries FOR DELETE
TO anon, authenticated
USING (false);