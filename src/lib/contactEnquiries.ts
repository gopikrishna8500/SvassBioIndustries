import { createClient } from '@supabase/supabase-js';

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);

export type ContactEnquiry = {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  sizeWeight: string;
  quantity: string;
  requirements: string;
  consent: boolean;
};

export async function submitContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const { error } = await supabase.from('contact_enquiries').insert({
    name: enquiry.name,
    company_name: enquiry.companyName || null,
    phone: enquiry.phone,
    email: enquiry.email,
    size_weight: enquiry.sizeWeight,
    quantity: enquiry.quantity,
    requirements: enquiry.requirements,
    consent: enquiry.consent,
  });

  if (error) throw error;
}
