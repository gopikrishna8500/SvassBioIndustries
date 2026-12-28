
import { ArrowUpRight, Phone } from 'lucide-react';

const logoUrl =
  'https://horizons-cdn.hostinger.com/cf6bbbc5-7b9e-4f13-8176-b5070dcc63c3/4eb2f40e3b0f84e3a40070c6a32cb4f0.png';

function Footer() {
  return (
    <footer className="w-full bg-white text-[#173d2e]">
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 lg:px-20">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_1fr_1.5fr] lg:gap-10">

          {/* Company logo and name */}
          <div>
            <a
              href="#home"
              aria-label="Svaas Bio Industries LLP home"
              className="mb-7 flex w-fit items-center gap-4"
            >
              <img
                src={logoUrl}
                alt="Svaas Bio Industries LLP logo"
                className="h-[78px] w-[78px] shrink-0 object-contain"
              />

              <span className="text-[18px] font-semibold leading-[1.2] tracking-[-0.5px] text-[#173d2e]">
                Svaas Bio
                <br />
                Industries LLP
              </span>
            </a>

            <p className="text-[14px] leading-6 text-[#78817b]">
              Better packaging.
              <br />
              A better tomorrow.
            </p>

            <p className="mt-6 text-[12px] text-[#89918c]">
              Svaas Bio Industries LLP
            </p>
          </div>

          {/* Explore */}
          <div className="flex flex-col items-start gap-3">
            <h3 className="mb-2 text-[13px] font-semibold text-[#173d2e]">
              Explore
            </h3>

            {[
              ['Home', '#home'],
              ['About Us', '#about'],
              ['Products', '#products'],
              ['Compliance', '#compliance'],
              ['Contact Us', '#contact'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-[13px] text-[#78817b] transition-colors duration-200 hover:text-[#17623f]"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Let's talk */}
          <div className="flex flex-col items-start gap-3">
            <h3 className="mb-2 text-[13px] font-semibold text-[#173d2e]">
              Let’s talk
            </h3>

            <a
              href="tel:+917569929196"
              className="flex items-center gap-2 text-[13px] text-[#78817b] transition-colors hover:text-[#17623f]"
            >
              <Phone size={15} />
              +91 75699 29196
            </a>

            <a
              href="tel:+919791013648"
              className="text-[13px] text-[#78817b] transition-colors hover:text-[#17623f]"
            >
              +91 97910 13648
            </a>

            <a
              href="https://wa.me/917569929196"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[13px] text-[#78817b] transition-colors hover:text-[#17623f]"
            >
              WhatsApp us
              <ArrowUpRight size={14} />
            </a>

            <a
              href="mailto:srisvaasbioindustries@gmail.com"
              className="text-[13px] text-[#78817b] transition-colors hover:text-[#17623f]"
            >
              srisvaasbioindustries@gmail.com
            </a>

            <a
              href="#contact"
              className="text-[13px] text-[#78817b] transition-colors hover:text-[#17623f]"
            >
              Order updates
            </a>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-5 text-[13px] font-semibold text-[#173d2e]">
              Visit us
            </h3>

            <p className="max-w-[350px] text-[13px] leading-[1.8] text-[#78817b]">
              18-654, PMR Building, JRD Industrial Estate,
              Kalpana Nagar, Kanuru, Tadigadapa Mandal,
              Vijayawada – 520 007, Andhra Pradesh, India
            </p>

            <div className="mt-5 space-y-2 text-[13px] text-[#78817b]">
              <p>Mon–Fri: 9 AM–6 PM</p>
              <p>Sat: 9 AM–2 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-[#e8ebe8]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 py-5 text-[11px] text-[#89918c] sm:flex-row sm:items-center sm:px-10 lg:px-20">
          <span>
            © 2026 Idealpath Software Solutions. All rights reserved.
          </span>

          <div className="flex items-center gap-6">
            <a
              href="/admin"
              className="transition-colors hover:text-[#17623f]"
            >
              Admin
            </a>

            <button
              type="button"
              className="transition-colors hover:text-[#17623f]"
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
