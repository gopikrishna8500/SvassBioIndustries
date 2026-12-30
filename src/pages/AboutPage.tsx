import {
  ArrowUpRight,
  Check,
  Leaf,
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Target,
  Lightbulb,
  Factory,
  Settings,
  ShieldCheck,
  ClipboardCheck,
  Award,
  BadgeCheck,
  FileCheck2,
} from 'lucide-react';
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


      {/* Premium Founding Partners Section */}
      <section className="relative overflow-hidden bg-[#102e23] text-white">

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#c5a66b]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#c5a66b]/10" />

        <div className="relative mx-auto max-w-[1280px] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">

          {/* Heading */}
          <div className="mb-16 text-center">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-9 bg-[#c5a66b]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#c5a66b]">
                Our Leadership
              </span>
              <span className="h-px w-9 bg-[#c5a66b]" />
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Meet Our Founding Partners
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#c6d4ca] sm:text-base">
              The driving force behind Svaas Bio Industries LLP.
              Two visionary leaders united by a shared commitment
              to innovation, business excellence and environmental sustainability.
            </p>
          </div>

          {/* Founder Cards */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* Founder One */}
            <article className="group relative overflow-hidden rounded-xl border border-[#c5a66b]/30 bg-[#193c2d] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#c5a66b] hover:shadow-2xl sm:p-10">

              <div className="absolute right-6 top-2 text-7xl font-bold text-white/[0.035]">
                01
              </div>

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-[#c5a66b]">
                    Founding Partner
                  </span>
                  <span className="text-4xl font-light text-[#c5a66b]/50">
                    01
                  </span>
                </div>

                <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#c5a66b]/60 bg-[#244b38] text-[#d9bd84] transition-transform duration-500 group-hover:scale-110">
                  <UserRound size={39} strokeWidth={1.2} />
                </div>

                <h3 className="max-w-md text-2xl font-semibold leading-snug sm:text-3xl">
                  Mrs. Adavi Venkata Sirisha Pavani
                </h3>

                <p className="mt-3 text-sm font-medium uppercase tracking-[2px] text-[#d9bd84]">
                  The Strategic Leader
                </p>

                <div className="my-7 h-px w-full bg-gradient-to-r from-[#c5a66b] via-[#c5a66b]/30 to-transparent" />

                <div className="space-y-6">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <GraduationCap size={19} className="text-[#c5a66b]" />
                      <h4 className="font-semibold text-white">
                        Background & Expertise
                      </h4>
                    </div>

                    <p className="text-sm leading-7 text-[#c6d4ca]">
                      A key founding partner, Adavi Venkata Sirisha Pavani
                      provides the strategic direction and operational oversight
                      for Svaas Bio Industries. An MBA graduate, she possesses
                      strong business acumen and a deep understanding of
                      corporate strategy and management.
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <Target size={19} className="text-[#c5a66b]" />
                      <h4 className="font-semibold text-white">
                        Contribution to Svaas
                      </h4>
                    </div>

                    <p className="text-sm leading-7 text-[#c6d4ca]">
                      Her professional background as a trainer has equipped
                      her with exceptional communication and leadership skills.
                      Her passion for environmental sustainability guides the
                      company's growth. She also brings technology expertise
                      and a focus on optimizing manufacturing processes,
                      innovation and operational excellence.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-6">
                  <Leaf size={17} className="text-[#c5a66b]" />
                  <span className="text-xs font-medium tracking-wide text-[#d9bd84]">
                    Leadership with environmental purpose
                  </span>
                </div>
              </div>
            </article>

            {/* Founder Two */}
            <article className="group relative overflow-hidden rounded-xl border border-[#c5a66b]/30 bg-[#193c2d] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#c5a66b] hover:shadow-2xl sm:p-10">

              <div className="absolute right-6 top-2 text-7xl font-bold text-white/[0.035]">
                02
              </div>

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-[#c5a66b]">
                    Founding Partner
                  </span>
                  <span className="text-4xl font-light text-[#c5a66b]/50">
                    02
                  </span>
                </div>

                <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#c5a66b]/60 bg-[#244b38] text-[#d9bd84] transition-transform duration-500 group-hover:scale-110">
                  <UserRound size={39} strokeWidth={1.2} />
                </div>

                <h3 className="text-2xl font-semibold leading-snug sm:text-3xl">
                  Mr. Vankadaru Srinivas
                </h3>

                <p className="mt-3 text-sm font-medium uppercase tracking-[2px] text-[#d9bd84]">
                  The Business Acumen
                </p>

                <div className="my-7 h-px w-full bg-gradient-to-r from-[#c5a66b] via-[#c5a66b]/30 to-transparent" />

                <div className="space-y-6">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <BriefcaseBusiness size={19} className="text-[#c5a66b]" />
                      <h4 className="font-semibold text-white">
                        Background & Expertise
                      </h4>
                    </div>

                    <p className="text-sm leading-7 text-[#c6d4ca]">
                      Vankadaru Srinivas brings extensive entrepreneurial
                      experience and business expertise to the partnership.
                      With a successful track record in the optic items and
                      tobacco-related products industries, he has a strong
                      understanding of market dynamics, distribution channels
                      and customer relations.
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <Lightbulb size={19} className="text-[#c5a66b]" />
                      <h4 className="font-semibold text-white">
                        Contribution to Svaas
                      </h4>
                    </div>

                    <p className="text-sm leading-7 text-[#c6d4ca]">
                      His business experience and market knowledge contribute
                      to the company's commercial strategy, business development
                      and customer relationships. His entrepreneurial approach
                      supports market expansion, effective distribution and
                      the long-term growth of Svaas Bio Industries LLP.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-6">
                  <Leaf size={17} className="text-[#c5a66b]" />
                  <span className="text-xs font-medium tracking-wide text-[#d9bd84]">
                    Business vision with sustainable growth
                  </span>
                </div>
              </div>
            </article>

          </div>

          {/* Partnership Banner */}
          <div className="relative mt-12 overflow-hidden rounded-xl border border-[#c5a66b]/40 bg-gradient-to-br from-[#244b38] to-[#153526] p-8 sm:p-12 lg:p-14">

            <div className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full border border-[#c5a66b]/10" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.3fr_1fr]">

              <div>
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#c5a66b]">
                  Together We Build
                </span>

                <h3 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                  A Powerful Partnership.
                  <br />
                  <span className="text-[#d9bd84]">
                    A Greener Tomorrow.
                  </span>
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-8 text-[#c6d4ca]">
                  Together, this dynamic duo combines strategic leadership
                  and business expertise. Their collective vision and dedication
                  are the cornerstones of Svaas Bio Industries LLP's commitment
                  to providing high-quality biodegradable solutions for a
                  cleaner and healthier planet.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    title: 'Strategic Leadership',
                    desc: 'Strategic thinking and operational excellence.',
                  },
                  {
                    title: 'Business Expertise',
                    desc: 'Market knowledge, distribution and customer relations.',
                  },
                  {
                    title: 'Innovation Focus',
                    desc: 'Continuous improvement and product development.',
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4 border-b border-white/10 pb-4 last:border-0">
                    <span className="text-sm font-semibold text-[#c5a66b]">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-[#c6d4ca]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Location */}
          <div className="mt-14 flex flex-col items-center text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a66b]/40 text-[#c5a66b]">
              <Leaf size={22} />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#c5a66b]">
              Our Strategic Location
            </span>

            <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Rooted in Vijayawada.
              <span className="text-[#d9bd84]"> Reaching Beyond.</span>
            </h3>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-[#c6d4ca]">
              Our operations are based in Vijayawada, a strategic location
              that allows us to cater to the growing demand for sustainable
              products across the region and beyond. This positioning enables
              efficient distribution and strong customer relationships
              throughout Andhra Pradesh and neighboring states.
            </p>
          </div>

        </div>
      </section>




      {/* Vision & Mission */}
      <section className="bg-[#f8f7f2]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-24">

          {/* Vision */}
          <div className="group rounded-xl border border-[#e9e3d7] bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:p-10">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9b486] bg-[#f4f1e9] text-[#a5874e]">
              <Target size={27} strokeWidth={1.4} />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a5874e]">
              Our Vision
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#19382c]">
              A Greener World.
              <br />
              <span className="font-light text-[#a5874e]">
                One Bag at a Time.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#73786f]">
              To be at the forefront of the sustainable packaging revolution,
              creating a world where every bag contributes to a cleaner,
              healthier planet. We envision a future where biodegradable
              solutions are the standard, not the exception.
            </p>

            <div className="mt-8 h-px w-16 bg-[#b69a65]" />
          </div>

          {/* Mission */}
          <div className="group rounded-xl bg-[#19382c] p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:p-10">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9b486]/60 bg-white/5 text-[#d9bd84]">
              <Leaf size={27} strokeWidth={1.4} />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#d9bd84]">
              Our Mission
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight text-white">
              Responsible Materials.
              <br />
              <span className="font-light text-[#d9bd84]">
                Everyday Reliability.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#d7e0d8]">
              To manufacture biodegradable packaging that combines
              functionality, quality and environmental consideration,
              supported by responsive customer service. We strive to
              make sustainable packaging a practical choice for businesses
              and communities.
            </p>

            <div className="mt-8 h-px w-16 bg-[#c9b486]" />
          </div>

        </div>
      </section>

{/* Quality & Certifications */}
<section className="bg-[#f8f7f2]">
  <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10 lg:px-16 lg:py-28">

    {/* Header */}
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a5874e]">
        Our Commitment to Excellence
      </span>

      <h2 className="mt-5 text-3xl font-semibold text-[#19382c] sm:text-5xl">
        Quality & Certifications
      </h2>

      <p className="mt-6 text-sm leading-8 text-[#73786f] sm:text-base">
        Our commitment to quality and sustainability is unwavering,
        backed by rigorous certifications and advanced manufacturing
        processes.
      </p>
    </div>

    {/* Manufacturing Excellence */}
    <div className="mb-16">

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c9b486] bg-white text-[#a5874e]">
          <Factory size={23} />
        </div>

        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a5874e]">
            Quality First
          </span>
          <h3 className="text-xl font-semibold text-[#19382c] sm:text-2xl">
            Manufacturing Excellence
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Advanced Materials */}
        <div className="group rounded-xl border border-[#e9e3d7] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f1e9] text-[#a5874e] transition-colors group-hover:bg-[#19382c] group-hover:text-white">
            <Leaf size={25} strokeWidth={1.5} />
          </div>

          <h4 className="text-lg font-semibold text-[#19382c]">
            Advanced Materials
          </h4>

          <p className="mt-4 text-sm leading-7 text-[#73786f]">
            Utilizing cornstarch and plant-based derivatives
            for superior biodegradability.
          </p>

          <div className="mt-7 h-px w-10 bg-[#b69a65]" />
        </div>

        {/* State of the Art */}
        <div className="group rounded-xl border border-[#e9e3d7] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f1e9] text-[#a5874e] transition-colors group-hover:bg-[#19382c] group-hover:text-white">
            <Settings size={25} strokeWidth={1.5} />
          </div>

          <h4 className="text-lg font-semibold text-[#19382c]">
            State-of-the-Art Processes
          </h4>

          <p className="mt-4 text-sm leading-7 text-[#73786f]">
            Modern manufacturing techniques ensuring
            consistent quality and performance.
          </p>

          <div className="mt-7 h-px w-10 bg-[#b69a65]" />
        </div>

        {/* Zero Harmful Residues */}
        <div className="group rounded-xl border border-[#e9e3d7] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f1e9] text-[#a5874e] transition-colors group-hover:bg-[#19382c] group-hover:text-white">
            <ShieldCheck size={25} strokeWidth={1.5} />
          </div>

          <h4 className="text-lg font-semibold text-[#19382c]">
            Zero Harmful Residues
          </h4>

          <p className="mt-4 text-sm leading-7 text-[#73786f]">
            Products are designed to decompose without
            leaving harmful toxic residues.
          </p>

          <div className="mt-7 h-px w-10 bg-[#b69a65]" />
        </div>

        {/* Rigorous Testing */}
        <div className="group rounded-xl border border-[#e9e3d7] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f1e9] text-[#a5874e] transition-colors group-hover:bg-[#19382c] group-hover:text-white">
            <ClipboardCheck size={25} strokeWidth={1.5} />
          </div>

          <h4 className="text-lg font-semibold text-[#19382c]">
            Rigorous Testing
          </h4>

          <p className="mt-4 text-sm leading-7 text-[#73786f]">
            Every batch undergoes comprehensive quality
            and biodegradability testing.
          </p>

          <div className="mt-7 h-px w-10 bg-[#b69a65]" />
        </div>

      </div>
    </div>

    {/* Certifications */}
    <div className="border-t border-[#e5e0d5] pt-14">

      <div className="mb-9 text-center">
        <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a5874e]">
          Our Credentials
        </span>

        <h3 className="mt-3 text-2xl font-semibold text-[#19382c] sm:text-3xl">
          Our Certifications & Registration
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#73786f]">
          Our regulatory credentials reflect our commitment
          to responsible business and quality standards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* CPCB */}
        <div className="group rounded-xl border border-[#e5dfd2] bg-white p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9b486] bg-[#f8f7f2] text-[#a5874e] transition-transform group-hover:scale-110">
            <Award size={37} strokeWidth={1.3} />
          </div>

          <h4 className="text-xl font-semibold text-[#19382c]">
            CPCB Certified
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#73786f]">
            Central Pollution Control Board
          </p>

          <div className="mx-auto mt-6 h-px w-12 bg-[#b69a65]" />
        </div>

        {/* AP State */}
        <div className="group rounded-xl border border-[#e5dfd2] bg-white p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9b486] bg-[#f8f7f2] text-[#a5874e] transition-transform group-hover:scale-110">
            <BadgeCheck size={37} strokeWidth={1.3} />
          </div>

          <h4 className="text-xl font-semibold text-[#19382c]">
            AP State Certified
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#73786f]">
            AP State Pollution Control Board
          </p>

          <div className="mx-auto mt-6 h-px w-12 bg-[#b69a65]" />
        </div>

        {/* LLP */}
        <div className="group rounded-xl border border-[#e5dfd2] bg-white p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9b486] bg-[#f8f7f2] text-[#a5874e] transition-transform group-hover:scale-110">
            <FileCheck2 size={37} strokeWidth={1.3} />
          </div>

          <h4 className="text-xl font-semibold text-[#19382c]">
            LLP Registration
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#73786f]">
            Limited Liability Partnership
          </p>

          <div className="mx-auto mt-6 h-px w-12 bg-[#b69a65]" />
        </div>

      </div>
    </div>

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
