
import { useState } from 'react';
import {
  ArrowUpRight,
  Leaf,
  Menu,
  ShoppingBag,
  X,
  LockKeyhole,
} from 'lucide-react';

const logoUrl = '/images/svaas-logo.png';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Compliance', href: '#compliance' },
  { label: 'Contact Us', href: '#contact' },
];

type HeaderProps = {
  activeNav: string;
  onOpenQuote: () => void;
};

function Header({ activeNav, onOpenQuote }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative z-50 w-full bg-white">
      {/* Announcement bar */}
      <div className="h-[34px] w-full bg-[#123f2e] text-white">
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-end px-5 sm:px-10">
          <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[12px]">
            <Leaf size={14} strokeWidth={1.8} />
            <span>Small choices. A greener tomorrow.</span>
          </div>

          <a
            href="mailto:srisvaasbioindustries@gmail.com"
            className="hidden items-center gap-1.5 text-[12px] transition-opacity hover:opacity-70 sm:flex"
          >
            srisvaasbioindustries@gmail.com
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="relative h-[96px] w-full border-b border-[#eeeeea] bg-white">
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
          {/* Logo + Company Name */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Svaas Bio Industries LLP home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <img
              src={logoUrl}
              alt="Svaas Bio Industries LLP logo"
              className="h-[62px] w-[62px] shrink-0 object-contain sm:h-[68px] sm:w-[68px]"
            />

            <span className="flex flex-col text-[16px] font-bold leading-[19px] tracking-[-0.4px] text-[#19382c] sm:text-[17px] sm:leading-[20px]">
              <span>Svaas Bio</span>
              <span>Industries LLP</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="absolute left-1/2 top-1/2 hidden h-full -translate-x-1/2 -translate-y-1/2 items-center gap-5 lg:flex xl:gap-8"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative flex h-full items-center whitespace-nowrap text-[14px] font-normal transition-colors ${
                  activeNav === item.label
                    ? 'text-[#164d37] after:absolute after:bottom-[24px] after:left-0 after:h-[2px] after:w-full after:bg-[#164d37]'
                    : 'text-[#4f5752] hover:text-[#164d37]'
                }`}
                aria-current={
                  activeNav === item.label ? 'page' : undefined
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="#products"
              onClick={closeMenu}
              aria-label="View products"
              className="flex h-8 w-8 items-center justify-center text-[#193c30] transition-transform hover:-translate-y-0.5"
            >
              <ShoppingBag size={21} strokeWidth={1.7} />
            </a>

            {/* Admin Login */}
            <a
              href="/admin"
              onClick={closeMenu}
              className="hidden h-[42px] items-center justify-center gap-2 rounded-[5px] border border-[#17623f] px-3 text-[13px] font-semibold text-[#17623f] transition-colors hover:bg-[#17623f] hover:text-white md:flex"
            >
              <LockKeyhole size={15} />
              Admin Login
            </a>

            {/* Get a Quote */}
            <button
              onClick={() => {
                closeMenu();
                onOpenQuote();
              }}
              className="hidden h-[46px] min-w-[125px] items-center justify-center gap-2 rounded-[5px] bg-[#17623f] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#10482e] sm:flex"
            >
              Get a Quote
              <ArrowUpRight size={16} />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded border border-[#e5e9e5] text-[#164d37] lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <nav
              className="absolute left-0 right-0 top-full flex flex-col border-t border-[#eeeeea] bg-white px-6 py-3 shadow-xl lg:hidden"
              aria-label="Mobile navigation"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`border-b border-[#f0f0ed] py-4 text-sm transition-colors ${
                    activeNav === item.label
                      ? 'font-semibold text-[#17623f]'
                      : 'text-[#4f5752] hover:text-[#17623f]'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile Admin Login */}
              <a
                href="/admin"
                onClick={closeMenu}
                className="mt-4 flex h-11 items-center justify-center gap-2 rounded border border-[#17623f] text-sm font-semibold text-[#17623f] transition-colors hover:bg-[#17623f] hover:text-white"
              >
                <LockKeyhole size={16} />
                Admin Login
              </a>

              <button
                onClick={() => {
                  closeMenu();
                  onOpenQuote();
                }}
                className="mt-3 flex h-11 items-center justify-center gap-2 rounded bg-[#17623f] text-sm font-semibold text-white"
              >
                Get a Quote
                <ArrowUpRight size={16} />
              </button>
            </nav>
          )}
        </div>
      </header>
    </div>
  );
}

export default Header;
