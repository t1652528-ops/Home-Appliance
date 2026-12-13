import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_NAME, buildWhatsAppUrl } from '../data/services';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerWhatsappHref = buildWhatsAppUrl(
    'Hi Dubai Appliance Repairi, I need AC, Fridge, or Home Appliance repair in Dubai.'
  );

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#00426B] text-white border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single crisp white wordmark */}
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EEAF3E]"
        >
          {BUSINESS_NAME}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/90"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
          >
            Services
          </a>
          <a
            href="#offerings"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
          >
            What We Offer
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
          >
            Reviews
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
          >
            About
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
          >
            Location
          </a>
        </nav>

        {/* Zone 3: 1 primary action on desktop + square bordered menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <a
            href={headerWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-white/75 text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EEAF3E]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#003152] border-t border-white/15 px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <a
              href="#services"
              onClick={closeMenu}
              className="py-2.5 px-2 text-sm font-medium text-white hover:bg-white/10 rounded"
            >
              Services
            </a>
            <a
              href="#offerings"
              onClick={closeMenu}
              className="py-2.5 px-2 text-sm font-medium text-white hover:bg-white/10 rounded"
            >
              What We Offer
            </a>
            <a
              href="#reviews"
              onClick={closeMenu}
              className="py-2.5 px-2 text-sm font-medium text-white hover:bg-white/10 rounded"
            >
              Happy Customers
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className="py-2.5 px-2 text-sm font-medium text-white hover:bg-white/10 rounded"
            >
              About Us
            </a>
            <a
              href="#location"
              onClick={closeMenu}
              className="py-2.5 px-2 text-sm font-medium text-white hover:bg-white/10 rounded"
            >
              Contact &amp; Location
            </a>
          </nav>
          <div className="pt-2 border-t border-white/15">
            <a
              href={headerWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
