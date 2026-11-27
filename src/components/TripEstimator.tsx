import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ALL_CIRCUITS } from '../data/circuits';
import {
  GROUP_SIZE_OPTIONS,
  GroupSizeOption,
  NIGHTS_OPTIONS,
  NightsOption,
  REGION_PERMIT_INFO,
  RegionKey,
  getEstimatorRecommendation,
} from '../utils/tripPlanner';

interface TripEstimatorProps {
  onJumpToRegion: (region: RegionKey) => void;
}

const REGION_OPTIONS: { key: RegionKey; label: string }[] = [
  { key: 'sikkim', label: 'Sikkim' },
  { key: 'meghalaya', label: 'Meghalaya' },
  { key: 'bhutan', label: 'Bhutan' },
  { key: 'arunachal', label: 'Arunachal Pradesh' },
];

export function TripEstimator({ onJumpToRegion }: TripEstimatorProps) {
  const [region, setRegion] = useState<RegionKey>('sikkim');
  const [nights, setNights] = useState<NightsOption>('5N/6D');
  const [groupSize, setGroupSize] = useState<GroupSizeOption>('Family (4–6 Pax)');

  const recommendation = getEstimatorRecommendation(
    region,
    nights,
    groupSize,
    ALL_CIRCUITS,
  );
  const { regionInfo, vehicleGuidance, whatsappUrl, exactDurationMatches } =
    recommendation;

  return (
    <section id="estimator" className="border-b border-[#D8E2DC] bg-[#EBF1EE]/65 py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2E6F56] uppercase">
            QUICK TRIP &amp; PERMIT ESTIMATOR
          </p>
          <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.1] text-[#0F2E22]">
            Check Your Arrival Hub, Permit Rules &amp; Vehicle Plan Before Booking Flights.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#51665C]">
            Select your target region, trip length, and group size to see exact entry requirements across our four Eastern Himalayan corridors.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 border border-[#D8E2DC] bg-white lg:grid-cols-12">
          {/* 3-Input Controls Column */}
          <div className="border-b border-[#D8E2DC] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="estimator-region"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#51665C]"
                >
                  01. Select Region
                </label>
                <select
                  id="estimator-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionKey)}
                  className="mt-2 block w-full min-h-[44px] border border-[#D8E2DC] bg-[#F7FAF8] px-3.5 py-2.5 text-[15px] font-medium text-[#0F2E22] focus:border-[#2E6F56] focus:outline-none"
                >
                  {REGION_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimator-nights"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#51665C]"
                >
                  02. Duration (Nights / Days)
                </label>
                <select
                  id="estimator-nights"
                  value={nights}
                  onChange={(e) => setNights(e.target.value as NightsOption)}
                  className="mt-2 block w-full min-h-[44px] border border-[#D8E2DC] bg-[#F7FAF8] px-3.5 py-2.5 font-mono text-[14px] font-medium text-[#0F2E22] tabular-nums focus:border-[#2E6F56] focus:outline-none"
                >
                  {NIGHTS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimator-group"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#51665C]"
                >
                  03. Group Size
                </label>
                <select
                  id="estimator-group"
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value as GroupSizeOption)}
                  className="mt-2 block w-full min-h-[44px] border border-[#D8E2DC] bg-[#F7FAF8] px-3.5 py-2.5 text-[15px] font-medium text-[#0F2E22] focus:border-[#2E6F56] focus:outline-none"
                >
                  {GROUP_SIZE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 border-t border-[#D8E2DC] pt-5 text-[13px] text-[#51665C]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#2E6F56]">
                Desk Lead Time
              </p>
              <p className="mt-1 leading-relaxed text-[#162620]">{regionInfo.leadTimeNote}</p>
            </div>
          </div>

          {/* Live Reactive Readout Column */}
          <div className="flex flex-col justify-between bg-[#F7FAF8]/50 p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8E2DC] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#51665C]">
                    Live Operational Readout
                  </p>
                  <h3 className="mt-1 font-serif text-[1.75rem] leading-tight text-[#0F2E22]">
                    {regionInfo.label} ·{' '}
                    <span className="font-mono text-[1.15rem] font-medium text-[#2E6F56] tabular-nums">
                      {nights}
                    </span>{' '}
                    · {groupSize}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#51665C]">
                  {regionInfo.hubCodes}
                </span>
              </div>

              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#2E6F56]">
                    Exact Arrival &amp; Departure Hub
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#0F2E22]">
                    {regionInfo.arrivalHub}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#2E6F56]">
                    Permit &amp; Border Rule — {regionInfo.permitTitle}
                  </dt>
                  <dd className="mt-1 text-[14.5px] leading-relaxed text-[#162620]">
                    {regionInfo.permitRule}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[#D8E2DC] pt-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#51665C]">
                      Recommended Vehicle Format
                    </dt>
                    <dd className="mt-1 text-[13.5px] leading-relaxed text-[#162620]">
                      {vehicleGuidance}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#51665C]">
                      Local Partner Handoff
                    </dt>
                    <dd className="mt-1 text-[13.5px] leading-relaxed text-[#162620]">
                      {regionInfo.partnerTransferNote}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8E2DC] pt-5">
              <div className="text-[13px] text-[#51665C]">
                {exactDurationMatches > 0 ? (
                  <span>
                    We have{' '}
                    <strong className="font-semibold text-[#0F2E22] tabular-nums">
                      {exactDurationMatches} ready-to-run {nights}
                    </strong>{' '}
                    {regionInfo.label} circuit below, or we customize from scratch.
                  </span>
                ) : (
                  <span>
                    No fixed {nights} template in {regionInfo.label}—our Siliguri desk can tailor any of our 5{' '}
                    {REGION_PERMIT_INFO[region].label} circuits to {nights}.
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToRegion(region)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#D8E2DC] bg-white px-4 py-2.5 text-[13px] font-medium text-[#0F2E22] hover:border-[#0F2E22] hover:bg-[#EBF1EE] whitespace-nowrap shrink-0"
                >
                  <span>See {regionInfo.label} (5)</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F2E22] px-5 py-2.5 text-[13.5px] font-medium text-[#F7FAF8] hover:bg-[#2E6F56] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Custom Quote on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
