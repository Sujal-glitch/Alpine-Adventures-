import { MessageCircle } from 'lucide-react';
import {
  BRAND_ADDRESS,
  BRAND_EMAIL,
  BRAND_LOGO_SRC,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../utils/tripPlanner';

export function Footer() {
  const floatWhatsAppUrl = buildWhatsAppUrl(
    "Hi Alpine Adventures, I'm on your website and would like help planning a trip.",
  );

  return (
    <>
      <footer className="bg-[#0F2E22] text-[#EBF1EE]">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 border-b border-[#244A3A] pb-12 md:grid-cols-3">
            {/* Column 1: Agency Summary & Brand Logo */}
            <div>
              <div className="inline-block border border-[#244A3A] bg-white px-3.5 py-2">
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Alpine Adventures"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="mt-4 max-w-[36ch] text-[14px] leading-[1.68] text-[#B8CCC2]">
                Siliguri-based Eastern Himalayas &amp; North East India travel desk. Curating private, permit-cleared road circuits across Sikkim, Meghalaya, Bhutan, and Arunachal Pradesh via vetted local hill partners.
              </p>
              <p className="mt-4 font-mono text-[11.5px] tracking-[0.06em] text-[#8FAEA0]">
                IXB · NJP · GAU · PHUENTSHOLING
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#8FAEA0]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8E2DC]">
                <li>
                  <a href="#circuits" className="hover:text-white hover:underline underline-offset-4">
                    All 20 Regional Circuits
                  </a>
                </li>
                <li>
                  <a href="#estimator" className="hover:text-white hover:underline underline-offset-4">
                    Quick Trip &amp; Permit Estimator
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white hover:underline underline-offset-4">
                    Traveler Reviews
                  </a>
                </li>
                <li>
                  <a href="#how-we-work" className="hover:text-white hover:underline underline-offset-4">
                    How Our Partner Network Works
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Official Siliguri Office Contact */}
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#8FAEA0]">
                Siliguri Desk Contact
              </h3>
              <dl className="mt-4 space-y-3 text-[14px] text-[#D8E2DC]">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8FAEA0]">
                    WhatsApp &amp; Phone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={floatWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[13.5px] text-white hover:underline underline-offset-4 tabular-nums"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8FAEA0]">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${BRAND_EMAIL}`}
                      className="font-mono text-[13px] text-white hover:underline underline-offset-4"
                    >
                      {BRAND_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8FAEA0]">
                    Office Address
                  </dt>
                  <dd className="mt-0.5 max-w-[34ch] leading-[1.6] text-[#D8E2DC]">
                    {BRAND_ADDRESS}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Bottom Legal & Setu OS Credit */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[12.5px] text-[#9BB6AA] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Alpine Adventures, Siliguri. All rights reserved.</p>
            <p className="font-mono text-[11.5px] text-[#B8CCC2]">Engineered by Setu OS</p>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right WhatsApp Pill */}
      <a
        href={floatWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Alpine Adventures on WhatsApp at ${WHATSAPP_DISPLAY}`}
        className="fixed right-4 bottom-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D8E2DC]/40 bg-[#0F2E22] px-4 py-2.5 text-[13px] font-medium text-[#F7FAF8] shadow-sm hover:bg-[#2E6F56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56] sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline font-mono text-[12px] tabular-nums">{WHATSAPP_DISPLAY}</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    </>
  );
}
