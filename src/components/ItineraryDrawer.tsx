import { useEffect, useRef } from 'react';
import { Check, MessageCircle, Minus, X } from 'lucide-react';
import {
  CircuitPackage,
  WHATSAPP_DISPLAY,
  buildPackageQuoteMessage,
  buildWhatsAppUrl,
} from '../utils/tripPlanner';

interface ItineraryDrawerProps {
  circuit: CircuitPackage | null;
  onClose: () => void;
}

export function ItineraryDrawer({ circuit, onClose }: ItineraryDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!circuit) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [circuit, onClose]);

  if (!circuit) return null;

  const quoteUrl = buildWhatsAppUrl(buildPackageQuoteMessage(circuit));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      {/* Subtle Backdrop */}
      <button
        type="button"
        aria-label="Close expedition dossier backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#0F2E22]/45 backdrop-blur-[2px]"
      />

      {/* Right-Hand Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[660px] flex-col border-l border-[#D8E2DC] bg-[#F7FAF8]">
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D8E2DC] bg-white px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#2E6F56] uppercase tabular-nums">
              {circuit.code} · {circuit.regionLabel} · {circuit.duration}
            </p>
            <h2
              id="dossier-title"
              className="mt-1 font-serif text-[1.75rem] leading-[1.12] text-[#0F2E22] sm:text-[2rem]"
            >
              {circuit.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close itinerary dossier"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8E2DC] bg-[#F7FAF8] text-[#0F2E22] hover:border-[#0F2E22] hover:bg-[#EBF1EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Dossier Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {/* Operational Facts Strip */}
          <dl className="grid grid-cols-1 gap-px border border-[#D8E2DC] bg-[#D8E2DC] sm:grid-cols-2">
            <div className="bg-white p-4">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#51665C]">
                Arrival &amp; Departure Hub
              </dt>
              <dd className="mt-1 text-[13.5px] font-semibold text-[#0F2E22]">
                {circuit.arrivalHub}
              </dd>
            </div>
            <div className="bg-white p-4">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#51665C]">
                Highest Elevation
              </dt>
              <dd className="mt-1 font-mono text-[13px] font-medium text-[#0F2E22] tabular-nums">
                {circuit.maxAltitude}
              </dd>
            </div>
            <div className="bg-white p-4 sm:col-span-2">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#2E6F56]">
                Permit &amp; Documentation Requirement
              </dt>
              <dd className="mt-1 text-[13.5px] leading-relaxed text-[#162620]">
                {circuit.permitRequirement}
              </dd>
            </div>
            <div className="bg-[#EBF1EE]/75 p-4 sm:col-span-2">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#51665C]">
                Route Line
              </dt>
              <dd className="mt-1 font-mono text-[12px] leading-relaxed text-[#0F2E22]">
                {circuit.routeLine}
              </dd>
            </div>
          </dl>

          {/* Complete Day-by-Day Itinerary */}
          <div className="mt-7">
            <div className="flex items-baseline justify-between border-b border-[#D8E2DC] pb-2.5">
              <h3 className="font-serif text-[1.45rem] text-[#0F2E22]">
                Day-by-Day Field Plan
              </h3>
              <span className="font-mono text-[11px] text-[#51665C] tabular-nums">
                {circuit.days.length} Days · Detailed Driving Hours
              </span>
            </div>

            <ol className="mt-4 space-y-4">
              {circuit.days.map((day) => (
                <li
                  key={day.day}
                  className="border border-[#D8E2DC] bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-[#2E6F56] uppercase">
                      Day {String(day.day).padStart(2, '0')}
                    </span>
                    <span className="text-[#51665C]">
                      {day.driveDuration} · Stay: <strong className="font-semibold text-[#0F2E22]">{day.overnight}</strong>
                    </span>
                  </div>

                  <h4 className="mt-2 text-[15.5px] font-semibold leading-snug text-[#0F2E22]">
                    {day.title}
                  </h4>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#51665C]">
                    {day.notes}
                  </p>

                  <div className="mt-3 border-t border-[#EBF1EE] pt-2.5 text-[12.5px] text-[#162620]">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#51665C]">
                      Key Stops:{' '}
                    </span>
                    <span>{day.stops.join(' · ')}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[#D8E2DC] bg-white p-5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2E6F56]">
                Included in Plan
              </h3>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#162620]">
                {circuit.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E6F56]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#D8E2DC] bg-[#EBF1EE]/60 p-5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#51665C]">
                Not Included
              </h3>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#51665C]">
                {circuit.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Minus
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#51665C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Bottom WhatsApp CTA */}
        <div className="border-t border-[#D8E2DC] bg-white px-5 py-4 sm:px-7">
          <p className="mb-2.5 text-[12px] text-[#51665C]">
            Quotes are calculated live for your exact travel dates, hotel preference &amp; group size.
          </p>
          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full min-h-[46px] items-center justify-center gap-2 bg-[#0F2E22] px-5 py-3 text-[14px] font-medium text-[#F7FAF8] hover:bg-[#2E6F56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Customize &amp; Quote on WhatsApp ({WHATSAPP_DISPLAY})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
