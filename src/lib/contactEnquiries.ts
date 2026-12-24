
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

// Temporary: Supabase connection disabled.
export async function submitContactEnquiry(
  enquiry: ContactEnquiry
): Promise<void> {
  console.log('Contact enquiry:', enquiry);

  throw new Error(
    'Enquiry submission is temporarily unavailable. Please contact us by phone or email.'
  );
}
