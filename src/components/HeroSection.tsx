import { useState } from 'react';
import { ArrowDownRight, MessageCircle, Mountain } from 'lucide-react';
import { HERO_IMAGE_SRC } from '../data/circuits';
import { buildWhatsAppUrl } from '../utils/tripPlanner';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    "Hi Alpine Adventures, I'd like to discuss a custom trip across Sikkim, Meghalaya, Bhutan, or Arunachal Pradesh.",
  );

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#D8E2DC] bg-[#F7FAF8]">
      <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="hero-stagger font-mono text-[11px] font-medium tracking-[0.13em] text-[#2E6F56] uppercase sm:text-xs">
                SILIGURI COMMAND DESK • SIKKIM • MEGHALAYA • BHUTAN • ARUNACHAL
              </p>

              <h1 className="hero-stagger mt-5 font-serif text-[clamp(2.5rem,4.3vw,4.1rem)] leading-[1.04] tracking-[-0.015em] text-[#0F2E22]">
                The Eastern Himalayas &amp; North East, Planned by Locals Who Know Every Road.
              </h1>

              <p className="hero-stagger mt-6 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#51665C] sm:text-[16.5px]">
                Direct pickups from Bagdogra (IXB), New Jalpaiguri (NJP), and Guwahati (GAU) coordinated from our Siliguri desk. Every circuit runs with vetted local hill drivers, inspected mountain stays, and end-to-end permit clearance across Sikkim PAP, Bhutan SDF, and Arunachal e-ILP corridors.
              </p>

              <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#circuits"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F2E22] px-6 py-3 text-[14px] font-medium text-[#F7FAF8] hover:bg-[#2E6F56] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
                >
                  <span>Browse 20 Circuits</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#0F2E22] bg-white px-6 py-3 text-[14px] font-medium text-[#0F2E22] hover:bg-[#EBF1EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F56]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#2E6F56]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quiet Editorial Desk Metadata */}
            <div className="hero-stagger mt-10 border-t border-[#D8E2DC] pt-5">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#51665C]">
                    Operations Hub
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#0F2E22]">
                    Champasari, Siliguri
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#51665C]">
                    Arrival Gateways
                  </p>
                  <p className="mt-1 font-mono text-[12px] sm:text-[13px] font-medium text-[#0F2E22] tabular-nums whitespace-nowrap">
                    IXB · NJP · GAU · PBH
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#51665C]">
                    Curated Circuits
                  </p>
                  <p className="mt-1 font-mono text-[13px] font-medium text-[#0F2E22] tabular-nums">
                    20 Routes · 4 Regions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Framed Himalayan Photography with Scroll-Linked Parallax */}
          <div className="hero-stagger flex flex-col border border-[#D8E2DC] bg-white p-2 lg:col-span-6">
            <div className="relative aspect-[16/11] w-full flex-1 overflow-hidden bg-[#EBF1EE] lg:aspect-auto lg:min-h-[420px]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Snow-capped Kanchenjunga Himalayan ridge rising above misty pine hill roads in the Eastern Himalayas"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="hero-parallax-img h-[112%] w-full -translate-y-[4%] object-cover object-center will-change-transform"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF1EE] p-8 text-center text-[#51665C]">
                  <Mountain className="h-10 w-10 text-[#2E6F56]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-xl text-[#0F2E22]">
                    Eastern Himalayas · Kanchenjunga Corridor
                  </p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8E2DC] bg-[#EBF1EE]/70 px-3.5 py-2.5 font-mono text-[11px] text-[#51665C]">
              <span>KANCHENJUNGA MASSIF &amp; HIGHLAND APPROACH</span>
              <span className="tabular-nums text-[#0F2E22]">27.7025° N · 88.1475° E</span>
            </div>
          </div>
        </div>

        {/* Full-Width Transit Corridor Strip */}
        <div className="hero-stagger mt-10 grid grid-cols-1 gap-px border border-[#D8E2DC] bg-[#D8E2DC] sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white px-4 py-3.5">
            <p className="font-mono text-[11px] text-[#2E6F56]">IXB / NJP → SIKKIM</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#162620]">
              Gangtok, Lachen, Lachung &amp; Pelling
            </p>
          </div>
          <div className="bg-white px-4 py-3.5">
            <p className="font-mono text-[11px] text-[#2E6F56]">GAU → MEGHALAYA</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#162620]">
              Shillong, Sohra, Dawki &amp; Kaziranga
            </p>
          </div>
          <div className="bg-white px-4 py-3.5">
            <p className="font-mono text-[11px] text-[#2E6F56]">IXB → PHUENTSHOLING → BHUTAN</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#162620]">
              Thimphu, Punakha, Paro &amp; Bumthang
            </p>
          </div>
          <div className="bg-white px-4 py-3.5">
            <p className="font-mono text-[11px] text-[#2E6F56]">GAU → ARUNACHAL</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#162620]">
              Dirang, Sela Pass, Tawang &amp; Ziro
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
