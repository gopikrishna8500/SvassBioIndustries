
import {
  ArrowUpRight,
  Check,
  FileCheck2,
  FileImage,
} from 'lucide-react';

type CompliancePageProps = {
  onOpenQuote: () => void;
};

type DocumentItem = {
  title: string;
  pages: number;
};

const documentGroups: DocumentItem[] = [
  {
    title: 'Authorization Documents',
    pages: 3,
  },
  {
    title: 'Factory Licence',
    pages: 2,
  },
  {
    title: 'Consent for Operation',
    pages: 4,
  },
  {
    title: 'Udyam Certificate',
    pages: 5,
  },
];

function CompliancePage({ onOpenQuote }: CompliancePageProps) {
  const handleDocumentClick = (documentTitle: string) => {
    // Replace this with the actual certificate image or PDF link later.
    alert(`${documentTitle} will be available soon.`);
  };

  return (
    <main className="min-h-screen bg-white text-[#19382c]">

      {/* Hero Section */}
      <section className="bg-[#edf3ed]">
        <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-8 sm:px-8 lg:px-10 lg:pb-24 lg:pt-12">

          {/* Breadcrumb */}
          <div className="mb-14 flex items-center gap-3 text-xs text-[#77847b]">
            <a
              href="#home"
              className="transition-colors hover:text-[#17623f]"
            >
              Home
            </a>
            <span>/</span>
            <span className="font-medium text-[#19382c]">
              Compliance
            </span>
          </div>

          <div className="max-w-[920px]">
            <p className="mb-6 text-[11px] font-bold uppercase tracking-[2.5px] text-[#17623f]">
              Compliance
            </p>

            <h1 className="text-4xl font-semibold leading-[1.2] tracking-[-1.5px] sm:text-5xl lg:text-[54px]">
              Responsible by choice.
              <br className="hidden sm:block" /> Transparent by nature.
            </h1>

            <p className="mt-6 max-w-[760px] text-sm leading-7 text-[#78847b] sm:text-base">
              Our commitment to quality starts with accountability.
              Explore our published company and regulatory documents.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency Banner */}
      <section className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 lg:px-10 lg:pt-16">
        <div className="flex flex-col gap-5 bg-[#edf3ed] p-7 sm:flex-row sm:items-start sm:p-9">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#19382c]">
            <FileCheck2 size={38} strokeWidth={1.5} />
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Transparency you can review.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#78847b]">
              Explore the company documents published on our reference
              website. For current validity, scope and product-specific
              applicability, please confirm with our team before ordering.
            </p>
          </div>
        </div>
      </section>

      {/* Document Library */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-20 sm:px-8 lg:px-10 lg:pb-24">

        <div className="mb-12">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#17623f]">
            Company records
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Document Library
          </h2>

          <p className="mt-4 max-w-[650px] text-sm leading-7 text-[#78847b]">
            Browse our company registration, authorization and regulatory
            documents. Certificate images and downloadable files will be
            added here.
          </p>
        </div>

        <div className="divide-y divide-[#e5e9e4] border-t border-[#e5e9e4]">

          {documentGroups.map((group) => (
            <section
              key={group.title}
              className="grid grid-cols-1 gap-7 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 lg:gap-20"
            >

              {/* Document Category */}
              <div>
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-[#17623f]">
                  Document Library
                </p>

                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {group.title}
                </h3>

                <p className="mt-4 max-w-[390px] text-sm leading-7 text-[#78847b]">
                  {group.title === 'Authorization Documents' &&
                    'Authorization letters published on the company reference website.'}

                  {group.title === 'Factory Licence' &&
                    'Factory licensing documents for review.'}

                  {group.title === 'Consent for Operation' &&
                    'Regulatory consent documents published by the company.'}

                  {group.title === 'Udyam Certificate' &&
                    'Business registration documentation.'}
                </p>
              </div>

              {/* Document Pages */}
              <div className="flex flex-col">
                {Array.from(
                  { length: group.pages },
                  (_, index) => index + 1
                ).map((page) => {
                  const documentTitle =
                    `${group.title} — page ${page}`;

                  return (
                    <div
                      key={page}
                      className="group flex min-h-[55px] items-center justify-between gap-3 border-b border-[#e5e9e4] py-3"
                    >

                      <div className="flex min-w-0 items-center gap-4">
                        <FileCheck2
                          size={20}
                          strokeWidth={1.5}
                          className="shrink-0 text-[#17623f]"
                        />

                        <span className="truncate text-sm text-[#53645a]">
                          {documentTitle}
                        </span>
                      </div>


                      <a
                        href={`/compliance/${group.title === 'Authorization Documents'
                            ? `authorization-page-${page}.jpg`
                            : group.title === 'Factory Licence'
                              ? `factory-licence-page-${page}.jpg`
                              : group.title === 'Consent for Operation'
                                ? `consent-page-${page}.jpg`
                                : `udyam-page-${page}.jpg`
                          }`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-[#64776a] transition-colors hover:text-[#17623f]"
                      >
                        View / save
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>


                    </div>
                  );
                })}
              </div>
            </section>
          ))}

        </div>
      </section>

      {/* Certificate Image Placeholder Section */}
      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-10">
        <div className="rounded-lg border border-dashed border-[#cbd9cc] bg-[#f7f9f6] p-7 sm:p-10">

          <div className="flex flex-col items-center text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f0e8] text-[#17623f]">
              <FileImage size={27} />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#17623f]">
              Certificate Gallery
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Official certificates and documents
            </h2>

            <p className="mt-3 max-w-[560px] text-sm leading-7 text-[#78847b]">
              Certificate previews will appear here once the original
              document images are provided.
            </p>

            <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {documentGroups.map((group) => (
                <div
                  key={group.title}
                  className="flex min-h-[180px] flex-col items-center justify-center rounded border border-[#e1e8df] bg-white p-5"
                >
                  <FileImage
                    size={30}
                    strokeWidth={1.3}
                    className="text-[#8ba18e]"
                  />

                  <p className="mt-4 text-center text-sm font-semibold">
                    {group.title}
                  </p>

                  <span className="mt-2 text-xs text-[#87938a]">
                    Image placeholder
                  </span>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
        <div className="relative overflow-hidden rounded-lg bg-[#153e2d] px-7 py-12 text-white sm:px-12 sm:py-14">

          <div className="absolute left-5 top-5 h-3 w-3 border-l border-t border-[#9ebda0]" />

          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[2px] text-[#b9d2bd]">
                Need more information?
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Need a specific certificate?
              </h2>

              <p className="mt-4 text-sm text-[#d0dfd2]">
                We're happy to help with your compliance requirements.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex shrink-0 items-center gap-4 rounded bg-white px-7 py-4 text-sm font-semibold text-[#19382c] transition-colors hover:bg-[#eaf1e9]"
            >
              Ask Our Team
              <ArrowUpRight size={18} />
            </button>

          </div>
        </div>
      </section>

    </main>
  );
}

export default CompliancePage;
