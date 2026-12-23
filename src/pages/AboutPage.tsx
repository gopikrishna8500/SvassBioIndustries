
import { ArrowUpRight, Check, Leaf } from 'lucide-react';

const facilityImage =
  'https://images.hostinger.com/cf6bbbc5-7b9e-4f13-8176-b5070dcc63c3/afd41d60-1c19-4845-93ac-bf1498393b9e.png';

type AboutPageProps = {
  onOpenQuote: () => void;
};

function AboutPage({ onOpenQuote }: AboutPageProps) {
  return (
    <div className="inner-page bg-white text-[#19382c]">

      {/* About Hero */}
      <section className="bg-[#eef4ed]">
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-7 sm:px-10 lg:px-16 lg:pb-24">

          <div className="mb-14 flex items-center gap-2 text-sm text-[#7b837d]">
            <a href="#home" className="transition hover:text-[#17623f]">
              Home
            </a>
            <span>/</span>
            <span className="font-medium text-[#19382c]">About Us</span>
          </div>

          <div className="max-w-[850px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
              About Us
            </p>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#19382c] sm:text-5xl lg:text-6xl">
              Built with purpose.
              <br />
              <em className="not-italic text-[#55705e]">
                Made with care.
              </em>
            </h1>

            <p className="mt-6 max-w-[680px] text-base leading-8 text-[#68756c] sm:text-lg">
              We’re working towards a future where responsible packaging is
              an everyday choice, not an exception.
            </p>
          </div>
        </div>
      </section>

      {/* About Details */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-24">

        <div className="relative">
          <div className="overflow-hidden rounded-lg bg-[#f1f3ed]">
            <img
              src={facilityImage}
              alt="Illustrative biodegradable packaging manufacturing facility"
              className="h-[350px] w-full object-cover sm:h-[460px]"
            />
          </div>

          <span className="absolute left-4 top-4 rounded bg-white/90 px-3 py-2 text-xs font-medium text-[#55705e]">
            Illustrative manufacturing image
          </span>

          <div className="absolute -bottom-5 right-4 rounded-lg bg-[#153e2d] px-6 py-5 text-white shadow-lg sm:right-8">
            <span className="block text-sm text-[#c4d7bd]">
              Rooted in India.
            </span>
            <strong className="mt-1 block text-lg">
              Thinking of tomorrow.
            </strong>
          </div>
        </div>

        <div className="pt-3 lg:pt-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
            Welcome to Svaas
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            A small change.
            <br />
            A lasting difference.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#68756c]">
            At Svaas Bio Industries LLP, we believe packaging should protect
            more than what’s inside. It should protect the world we share.
          </p>

          <p className="mt-4 text-base leading-8 text-[#68756c]">
            Established in 2025 in Vijayawada, we make biodegradable bags
            that bring together everyday strength and environmental
            responsibility.
          </p>

          <ul className="mt-7 space-y-4">
            <li className="flex items-start gap-3 text-sm text-[#405b49]">
              <Check size={17} className="mt-0.5 shrink-0 text-[#17623f]" />
              Thoughtfully selected plant-based materials
            </li>
            <li className="flex items-start gap-3 text-sm text-[#405b49]">
              <Check size={17} className="mt-0.5 shrink-0 text-[#17623f]" />
              Manufacturing focused on consistency and quality
            </li>
            <li className="flex items-start gap-3 text-sm text-[#405b49]">
              <Check size={17} className="mt-0.5 shrink-0 text-[#17623f]" />
              Responsive support for your business
            </li>
          </ul>

          <a
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#17623f] transition hover:gap-3"
            href="#compliance"
          >
            Explore our compliance documents
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-[#f7f8f4]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">

          <div className="mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
              About Svaas Bio Industries LLP
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              A greener planet is possible,
              <br />
              one bag at a time.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">

            <div className="space-y-5 text-base leading-8 text-[#68756c]">
              <p>
                In a world grappling with the environmental impact of
                single-use plastics, Svaas Bio Industries LLP emerges as a
                beacon of change from Vijayawada, Andhra Pradesh. Established
                with a commitment to environmental stewardship, we are
                dedicated to manufacturing and supplying high-quality,
                certified biodegradable bags.
              </p>

              <p>
                At the core of our operations is the belief that a greener
                planet is possible, one bag at a time. We specialize in
                comprehensive biodegradable solutions, meticulously crafted
                to meet the diverse needs of our customers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-[#e2e9df] bg-white p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#849387]">
                  Established
                </span>
                <strong className="mt-2 block text-3xl font-semibold text-[#17623f]">
                  2025
                </strong>
                <p className="mt-2 text-sm text-[#68756c]">
                  Incorporated on January 24, 2025
                </p>
              </div>

              <div className="rounded-lg border border-[#e2e9df] bg-white p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#849387]">
                  Location
                </span>
                <strong className="mt-2 block text-2xl font-semibold text-[#17623f]">
                  Vijayawada
                </strong>
                <p className="mt-2 text-sm text-[#68756c]">
                  Andhra Pradesh, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-24">

        <div className="rounded-lg bg-[#eef4ed] p-8 sm:p-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
            Our vision
          </p>
          <h2 className="text-3xl font-semibold leading-tight">
            A greener world,
            <br />
            <em className="not-italic text-[#55705e]">one bag at a time.</em>
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#68756c]">
            To make sustainable packaging a practical choice for businesses
            and communities, helping reduce reliance on conventional plastics.
          </p>
        </div>

        <div className="rounded-lg bg-[#153e2d] p-8 text-white sm:p-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#c4d7bd]">
            Our mission
          </p>
          <h2 className="text-3xl font-semibold leading-tight">
            Responsible materials.
            <br />
            <em className="not-italic text-[#c4d7bd]">
              Everyday reliability.
            </em>
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#d4dfd4]">
            To manufacture biodegradable packaging that combines
            functionality, quality and environmental consideration,
            supported by responsive customer service.
          </p>
        </div>
      </section>

      {/* Production Approach */}
      <section className="border-t border-[#e8ebe5]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-24">

          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
              <Leaf size={18} />
              From material to finished packaging.
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Thoughtful at every stage.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#68756c]">
              Our manufacturing approach brings together material selection,
              film processing, cutting, sealing and packing. We focus on
              consistent output, functional strength and careful quality
              checks.
            </p>

            <p className="mt-4 text-base leading-8 text-[#68756c]">
              Discuss product specifications, available sizes, custom
              requirements and order timelines directly with our team.
            </p>

            <button
              className="mt-7 inline-flex items-center gap-3 rounded bg-[#17623f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10482e]"
              onClick={onOpenQuote}
            >
              Discuss your requirements
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default AboutPage;
