/*
# Restrict contact enquiry access

1. Changes
- Keep INSERT access for the public enquiry form on `contact_enquiries`.
- Remove SELECT, UPDATE, and DELETE table privileges from `anon` and `authenticated`.

2. Security
- Enquiries remain write-only from the public browser.
- Existing RLS policies continue to deny public reads, updates, and deletes.
- No enquiry data is exposed through the client-facing Data API.
*/

REVOKE SELECT, UPDATE, DELETE ON public.contact_enquiries FROM anon, authenticated;
GRANT INSERT ON public.contact_enquiries TO anon, authenticated;