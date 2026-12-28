
import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { ContactEnquiry } from '@/lib/contactEnquiries';

type ContactPageProps = {
  onSubmitEnquiry: (enquiry: ContactEnquiry) => Promise<void>;
};

function ContactPage({ onSubmitEnquiry }: ContactPageProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiry: ContactEnquiry = {
      name: String(formData.get('name') ?? '').trim(),
      companyName: String(formData.get('companyName') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      sizeWeight: String(formData.get('sizeWeight') ?? '').trim(),
      quantity: String(formData.get('quantity') ?? '').trim(),
      requirements: String(formData.get('requirements') ?? '').trim(),
      consent: formData.get('consent') === 'on',
    };

    setSubmitting(true);
    setError('');

    try {
      await onSubmitEnquiry(enquiry);
      form.reset();
      setSubmitted(true);
    } catch {
      setError(
        'We couldn’t send your enquiry right now. Please try again or contact us directly by phone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded border border-[#e3e8e2] bg-white px-4 py-3 text-sm text-[#19382c] outline-none transition placeholder:text-[#87938a] focus:border-[#17623f] focus:ring-2 focus:ring-[#17623f]/10';

  return (
    <div className="min-h-screen bg-[#fafaf7] text-[#19382c]">

      {/* Contact Hero */}
      <section className="w-full bg-[#edf3ed]">
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-10 lg:px-16 lg:pb-24 lg:pt-16">
          <div className="max-w-[850px]">
            <p className="mb-8 flex items-center gap-2 text-sm text-[#7b837d]">
              <a href="#home" className="hover:text-[#17623f]">
                Home
              </a>
              <span>/</span>
              <span className="font-medium text-[#19382c]">
                Contact Us
              </span>
            </p>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce8df] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
              <MessageCircle size={15} />
              Contact Us
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#19382c] sm:text-5xl lg:text-6xl">
              A better future begins
              <br />
              <em className="font-normal text-[#17623f]">
                with a conversation.
              </em>
            </h1>

            <p className="mt-5 max-w-[650px] text-base leading-8 text-[#68756c] sm:text-lg">
              From your first question to your next bulk order, our team is
              here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#8b9a8e]">
            A real team. A real conversation.
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Let’s build a
            <br />
            <em className="font-normal text-[#17623f]">
              greener tomorrow.
            </em>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="flex gap-4">
            <Phone size={21} strokeWidth={1.5} className="shrink-0 text-[#17623f]" />
            <div>
              <span className="mb-2 block text-sm text-[#7b837d]">
                Give us a call
              </span>
              <a href="tel:+917569929196" className="block font-medium hover:text-[#17623f]">
                +91 75699 29196
              </a>
              <a href="tel:+919791013648" className="block font-medium hover:text-[#17623f]">
                +91 97910 13648
              </a>
            </div>
          </div>

          <div className="flex gap-4">
            <MapPin size={21} strokeWidth={1.5} className="shrink-0 text-[#17623f]" />
            <div>
              <span className="mb-2 block text-sm text-[#7b837d]">
                Visit our facility
              </span>
              <p className="text-sm leading-7 text-[#68756c]">
                18-654, PMR Building, JRD Industrial Estate, Kalpana Nagar,
                Kanuru, Tadigadapa Mandal, Vijayawada – 520 007, Andhra
                Pradesh, India
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock3 size={21} strokeWidth={1.5} className="shrink-0 text-[#17623f]" />
            <div>
              <span className="mb-2 block text-sm text-[#7b837d]">
                Business hours
              </span>
              <p className="text-sm leading-7 text-[#68756c]">
                Monday–Friday: 9 AM–6 PM
                <br />
                Saturday: 9 AM–2 PM
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="bg-[#edf3ed] px-5 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          <div className="lg:pt-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#17623f]">
              <MessageCircle size={24} />
            </div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
              Let’s talk requirements
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              How can we help?
            </h2>

            <p className="mt-5 max-w-md text-base leading-8 text-[#68756c]">
              Share your requirements and our team will get back to you.
            </p>

            <a
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#17623f] transition hover:text-[#10482e]"
              href="https://wa.me/917569929196"
              target="_blank"
              rel="noreferrer"
            >
              Start a WhatsApp conversation
              <ArrowUpRight size={17} />
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#7b837d]">
              Prefer email? Include your email in the enquiry form and request
              an email response.
            </p>
          </div>

          <div className="rounded-lg border border-[#e0e8df] bg-white p-6 shadow-sm md:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#f0f5ef] text-[#17623f]">
                  <Check size={26} />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
                  Enquiry received
                </p>

                <h2 className="text-2xl font-semibold sm:text-3xl">
                  Thank you for reaching out.
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#68756c]">
                  Our team will review your requirements and get back to you
                  soon.
                </p>

                <button
                  type="button"
                  className="mt-8 inline-flex items-center gap-2 rounded bg-[#17623f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#10482e]"
                  onClick={() => setSubmitted(false)}
                >
                  Send another enquiry
                  <ArrowUpRight size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium">
                    Your name *
                    <input required name="name" placeholder="Your name" className={inputClass} />
                  </label>

                  <label className="space-y-2 text-sm font-medium">
                    Company name
                    <input name="companyName" placeholder="Your company" className={inputClass} />
                  </label>

                  <label className="space-y-2 text-sm font-medium">
                    Phone number *
                    <input required name="phone" type="tel" placeholder="+91" className={inputClass} />
                  </label>

                  <label className="space-y-2 text-sm font-medium">
                    Email address *
                    <input required name="email" type="email" placeholder="you@company.com" className={inputClass} />
                  </label>

                  <label className="space-y-2 text-sm font-medium">
                    Required size / weight *
                    <input required name="sizeWeight" placeholder="e.g. 16x20, 35 micron" className={inputClass} />
                  </label>

                  <label className="space-y-2 text-sm font-medium">
                    Required quantity *
                    <input required name="quantity" placeholder="e.g. 10,000 bags" className={inputClass} />
                  </label>
                </div>

                <label className="block space-y-2 text-sm font-medium">
                  Your requirements *
                  <textarea
                    required
                    name="requirements"
                    rows={5}
                    placeholder="Tell us what you need..."
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="flex items-start gap-3 text-sm text-[#68756c]">
                  <input
                    required
                    name="consent"
                    type="checkbox"
                    className="mt-1 accent-[#17623f]"
                  />
                  <span>I agree to be contacted about this enquiry.</span>
                </label>

                {error && (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  className="inline-flex items-center gap-2 rounded bg-[#17623f] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10482e] disabled:cursor-not-allowed disabled:opacity-60"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? 'Sending enquiry...' : 'Send Enquiry'}
                  <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Find Us */}
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-10 md:grid-cols-2 md:items-center lg:px-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#8b9a8e]">
            Find us
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Rooted in Vijayawada.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#68756c]">
            18-654, PMR Building, JRD Industrial Estate, Kalpana Nagar,
            Kanuru, Tadigadapa Mandal, Vijayawada – 520 007, Andhra Pradesh,
            India
          </p>

          <a
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#17623f] hover:text-[#10482e]"
            href="https://www.google.com/maps/search/?api=1&query=18-654%20PMR%20Building%20JRD%20Industrial%20Estate%20Vijayawada"
            target="_blank"
            rel="noreferrer"
          >
            Get directions
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-[#e0e8df] bg-[#f0f5ef] p-8 text-center">
          <MapPin size={35} strokeWidth={1.4} className="mb-4 text-[#17623f]" />
          <strong className="text-lg text-[#19382c]">
            Our Vijayawada location
          </strong>
          <p className="mt-3 text-sm text-[#68756c]">
            Open Google Maps to view our location and get directions.
          </p>
          <a
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#17623f] hover:text-[#10482e]"
            href="https://www.google.com/maps/search/?api=1&query=18-654%20PMR%20Building%20JRD%20Industrial%20Estate%20Vijayawada"
            target="_blank"
            rel="noreferrer"
          >
            Open Google Maps
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#153e2d] px-5 py-16 text-center text-white sm:px-10 lg:px-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#c4d7bd]">
          We’re here to help
        </p>

        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
          Your next sustainable
          <br />
          <em className="font-normal text-[#c4d7bd]">
            step starts here.
          </em>
        </h2>

        <a
          className="mt-8 inline-flex items-center gap-2 rounded bg-white px-7 py-3.5 text-sm font-semibold text-[#17623f] transition hover:bg-[#eaf1e9]"
          href="mailto:srisvaasbioindustries@gmail.com"
        >
          srisvaasbioindustries@gmail.com
          <Mail size={16} />
        </a>
      </section>
    </div>
  );
}

export default ContactPage;
