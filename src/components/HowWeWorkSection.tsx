import { MessageCircle } from 'lucide-react';
import { TRUST_PILLARS } from '../data/reviews';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../utils/tripPlanner';

export function HowWeWorkSection() {
  const planningUrl = buildWhatsAppUrl(
    "Hi Alpine Adventures, I'd like to talk through routes, permits, and stay options for an upcoming North East / Bhutan trip.",
  );

  return (
    <section id="how-we-work" className="border-b border-[#D8E2DC] bg-[#F7FAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2E6F56] uppercase">
              HOW ALPINE ADVENTURES WORKS
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.08] text-[#0F2E22]">
              One Siliguri Desk. Four Local Mountain Partner Networks.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#51665C]">
              Mountain states enforce strict local taxi unions and cross-border permit rules. Instead of pushing one out-of-state cab where it is not allowed, we coordinate vetted local partners in every region so handoffs stay invisible.
            </p>
          </div>

          <a
            href={planningUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#0F2E22] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#0F2E22] hover:bg-[#0F2E22] hover:text-[#F7FAF8] whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Message Our Desk ({WHATSAPP_DISPLAY})</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-[#D8E2DC] bg-[#D8E2DC] lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="trust-card flex flex-col justify-between bg-white p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#2E6F56] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="mt-3 font-serif text-[1.65rem] leading-[1.15] text-[#0F2E22]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#51665C]">
                  {pillar.summary}
                </p>
              </div>
              <p className="mt-6 border-t border-[#EBF1EE] pt-4 font-mono text-[11.5px] text-[#0F2E22]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
