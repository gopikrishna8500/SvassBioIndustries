import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  X,
} from 'lucide-react';
import AdminPage from '@/pages/AdminPage';
import Header from '@/components/Header';
import HomePage from '@/components/HomePage';
import Footer from '@/components/Footer';
import AboutPage from '@/pages/AboutPage';
import CompliancePage from '@/pages/CompliancePage';
import ContactPage from '@/pages/ContactPage';
import ProductsPage from '@/pages/ProductsPage';

import {
  submitContactEnquiry,
  type ContactEnquiry,
} from '@/lib/contactEnquiries';

function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [routeHash, setRouteHash] = useState<string>(
    () => window.location.hash || '#home'
  );

  useEffect(() => {
    const handleHashChange = (): void => {
      setRouteHash(window.location.hash || '#home');
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (
      routeHash === '#about' ||
      routeHash === '#products' ||
      routeHash === '#compliance' ||
      routeHash === '#home'
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document
      .getElementById(routeHash.slice(1))
      ?.scrollIntoView({ behavior: 'smooth' });
  }, [routeHash]);

  const isAboutPage = routeHash === '#about';
  const isProductsPage = routeHash === '#products';
  const isCompliancePage = routeHash === '#compliance';
  const isContactPage = routeHash === '#contact';

  const activeNav = isAboutPage
    ? 'About Us'
    : isCompliancePage
      ? 'Compliance'
      : isContactPage
        ? 'Contact Us'
        : isProductsPage
          ? 'Products'
          : 'Home';

  const openQuote = (): void => {
    setSubmitted(false);
    setQuoteOpen(true);
  };

  const handleEnquirySubmit = async (
    enquiry: ContactEnquiry
  ): Promise<void> => {
    await submitContactEnquiry(enquiry);
  };
 if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
    return <AdminPage />;
  }
  return (
    <div className="site-shell">
      <Header
        activeNav={activeNav}
        onOpenQuote={openQuote}
      />

      <main>
        {isAboutPage ? (
          <AboutPage onOpenQuote={openQuote} />
        ) : isProductsPage ? (
          <ProductsPage onOpenQuote={openQuote} />
        ) : isCompliancePage ? (
          <CompliancePage onOpenQuote={openQuote} />
        ) : isContactPage ? (
          <ContactPage onSubmitEnquiry={handleEnquirySubmit} />
        ) : (
          <HomePage onOpenQuote={openQuote} />
        )}
      </main>

      {/* Reusable footer component */}
      <Footer />

      <a
        className="whatsapp-button"
        href="https://wa.me/917569929196"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Svaas on WhatsApp"
      >
        <MessageCircle size={27} strokeWidth={1.7} />
      </a>

      {quoteOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setQuoteOpen(false);
            }
          }}
        >
          <div
            className="quote-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
          >
            <button
              className="modal-close"
              onClick={() => setQuoteOpen(false)}
              aria-label="Close quote form"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check size={24} />
                </div>

                <p className="eyebrow">Thank you</p>
                <h2>We’ll be in touch soon.</h2>

                <p>
                  Your enquiry has been noted. Our team will reach out to
                  understand your packaging needs.
                </p>

                <button
                  className="button"
                  onClick={() => setQuoteOpen(false)}
                >
                  Back to the site
                  <ArrowRight size={17} />
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Let’s talk</p>
                <h2 id="quote-title">Tell us what you pack.</h2>

                <p className="modal-intro">
                  Share a few details and we’ll help you explore the right
                  biodegradable packaging solution.
                </p>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <label>
                    Name
                    <input
                      required
                      name="name"
                      placeholder="Your name"
                    />
                  </label>

                  <label>
                    Work email
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                    />
                  </label>

                  <label>
                    What do you need?
                    <textarea
                      required
                      name="message"
                      placeholder="Tell us a little about your requirement"
                      rows={4}
                    />
                  </label>

                  <button className="button" type="submit">
                    Send enquiry
                    <ArrowUpRight size={17} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;