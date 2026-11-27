import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Mountain } from 'lucide-react';
import {
  CircuitPackage,
  REGION_PERMIT_INFO,
  RegionFilter,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  filterCircuitsByRegion,
  getRegionCounts,
} from '../utils/tripPlanner';

interface CircuitCatalogProps {
  circuits: CircuitPackage[];
  activeRegion: RegionFilter;
  onSelectRegion: (region: RegionFilter) => void;
  onOpenCircuit: (circuit: CircuitPackage) => void;
}

const REGION_TABS: { key: RegionFilter; label: string }[] = [
  { key: 'sikkim', label: 'Sikkim' },
  { key: 'meghalaya', label: 'Meghalaya' },
  { key: 'bhutan', label: 'Bhutan' },
  { key: 'arunachal', label: 'Arunachal Pradesh' },
  { key: 'all', label: 'All Regions' },
];

function CircuitCard({
  pkg,
  onOpen,
}: {
  pkg: CircuitPackage;
  onOpen: (circuit: CircuitPackage) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      data-testid="circuit-card"
      className="reveal-card group flex flex-col border border-[#D8E2DC] bg-white hover:border-[#2E6F56]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D8E2DC] bg-[#EBF1EE]">
        {!imgFailed ? (
          <img
            src={pkg.image}
            alt={pkg.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF1EE] p-6 text-center text-[#51665C]">
            <Mountain className="h-7 w-7 text-[#2E6F56]" aria-hidden="true" />
            <p className="mt-2 font-serif text-lg text-[#0F2E22]">{pkg.regionLabel}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Clean unboxed JetBrains Mono metadata line (zero pill badges) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] font-medium text-[#2E6F56] tabular-nums">
          <span className="font-semibold text-[#0F2E22]">{pkg.duration}</span>
          <span aria-hidden="true" className="text-[#9AB0A5]">·</span>
          <span>{pkg.regionLabel}</span>
          <span aria-hidden="true" className="text-[#9AB0A5]">·</span>
          <span className="text-[#51665C]">{pkg.code}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-[1.6rem] leading-[1.16] text-[#0F2E22]">
          {pkg.title}
        </h3>

        <p className="mt-2.5 font-mono text-[11.5px] leading-relaxed text-[#51665C]">
          {pkg.routeLine}
        </p>

        <ul className="mt-4 flex-1 space-y-2 border-t border-[#D8E2DC] pt-4 text-[13.5px] leading-[1.55] text-[#162620]">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.52rem] h-1 w-1 shrink-0 bg-[#2E6F56]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-[#D8E2DC] pt-4">
          <button
            type="button"
            onClick={() => onOpen(pkg)}
            aria-label={`View full day-by-day plan for ${pkg.duration} ${pkg.title}`}
            className="inline-flex w-full min-h-[44px] items-center justify-between border border-[#0F2E22] bg-[#F7FAF8] px-4 py-2.5 text-[13.5px] font-medium text-[#0F2E22] hover:bg-[#0F2E22] hover:text-[#F7FAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
          >
            <span>View Full Day-by-Day Plan</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function CircuitCatalog({
  circuits,
  activeRegion,
  onSelectRegion,
  onOpenCircuit,
}: CircuitCatalogProps) {
  const counts = getRegionCounts(circuits);
  const visibleCircuits = filterCircuitsByRegion(circuits, activeRegion);

  return (
    <section id="circuits" className="border-b border-[#D8E2DC] bg-[#F7FAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2E6F56] uppercase">
              20 FIELD-TESTED ITINERARIES · ZERO FIXED PACKAGE INFLATION
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] text-[#0F2E22]">
              Curated Eastern Himalayan &amp; North East Circuits.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#51665C]">
              Every circuit is priced freshly based on your travel season, hotel category, and group size—never padded with flat off-season markups. Open any dossier for driving hours, permit rules, and daily stops.
            </p>
          </div>

          <p className="font-mono text-xs text-[#51665C] tabular-nums lg:text-right">
            Showing <span className="font-semibold text-[#0F2E22]">{visibleCircuits.length}</span> of{' '}
            <span className="font-semibold text-[#0F2E22]">{circuits.length}</span> circuits
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter circuits by region"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#D8E2DC] pb-5"
        >
          {REGION_TABS.map((tab) => {
            const isActive = activeRegion === tab.key;
            const count = counts[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectRegion(tab.key)}
                className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56] ${
                  isActive
                    ? 'border-[#0F2E22] bg-[#0F2E22] text-[#F7FAF8]'
                    : 'border-[#D8E2DC] bg-white text-[#162620] hover:border-[#2E6F56] hover:bg-[#EBF1EE]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11.5px] tabular-nums ${
                    isActive ? 'text-[#CBE0D6]' : 'text-[#51665C]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Circuit Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCircuits.map((pkg) => (
            <CircuitCard key={pkg.id} pkg={pkg} onOpen={onOpenCircuit} />
          ))}

          {activeRegion !== 'all' && (
            <aside className="reveal-card flex flex-col justify-between border border-[#D8E2DC] bg-[#EBF1EE]/75 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#2E6F56]">
                  CUSTOM {REGION_PERMIT_INFO[activeRegion].label.toUpperCase()} DESK
                </p>
                <h3 className="mt-3 font-serif text-[1.75rem] leading-[1.14] text-[#0F2E22]">
                  Need a Different Pace, Extra Rest Day, or Cross-Region Combo?
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#51665C]">
                  Every itinerary on our desk can be shortened for long weekends, paced gently for senior parents, or linked across borders (such as Sikkim + Bhutan or Meghalaya + Tawang).
                </p>

                <dl className="mt-5 space-y-3 border-t border-[#D8E2DC] pt-4 text-[13px]">
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#51665C]">
                      Primary Hub
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0F2E22]">
                      {REGION_PERMIT_INFO[activeRegion].arrivalHub}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#51665C]">
                      Permit Lead Time
                    </dt>
                    <dd className="mt-0.5 text-[#162620]">
                      {REGION_PERMIT_INFO[activeRegion].leadTimeNote}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-[#D8E2DC] pt-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Alpine Adventures, I want to customize a ${REGION_PERMIT_INFO[activeRegion].label} itinerary. Here are my rough dates and group size:`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-[#0F2E22] px-4 py-2.5 text-[13.5px] font-medium text-[#F7FAF8] hover:bg-[#2E6F56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Plan Custom {REGION_PERMIT_INFO[activeRegion].label} ({WHATSAPP_DISPLAY})</span>
                </a>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
