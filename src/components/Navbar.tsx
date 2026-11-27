import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_LOGO_SRC, buildWhatsAppUrl } from '../utils/tripPlanner';

const NAV_LINKS = [
  { label: 'Circuits (20)', href: '#circuits' },
  { label: 'Trip Estimator', href: '#estimator' },
  { label: 'Traveler Reviews', href: '#reviews' },
  { label: 'How We Work', href: '#how-we-work' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappDirectUrl = buildWhatsAppUrl(
    "Hi Alpine Adventures, I'm exploring an Eastern Himalayas / North East trip. Could you help me plan a circuit?",
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8E2DC] bg-[#F7FAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-8 md:gap-8">
        <a
          href="#top"
          aria-label="Alpine Adventures Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56]"
        >
          <img
            src={BRAND_LOGO_SRC}
            alt="Alpine Adventures"
            className="h-11 w-auto sm:h-12 object-contain mix-blend-multiply"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#162620]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-[#162620] hover:text-[#2E6F56] hover:underline underline-offset-4 decoration-[#2E6F56]/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F56]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#0F2E22] px-3.5 py-2 text-[12px] sm:px-4 sm:text-[13px] font-medium text-[#F7FAF8] hover:bg-[#2E6F56] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8E2DC] bg-white text-[#0F2E22] hover:bg-[#EBF1EE] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D8E2DC] bg-white px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-[15px] font-medium text-[#0F2E22] hover:text-[#2E6F56]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
