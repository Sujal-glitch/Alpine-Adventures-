export type RegionKey = 'sikkim' | 'meghalaya' | 'bhutan' | 'arunachal';
export type RegionFilter = 'all' | RegionKey;
export type NightsOption = '3N/4D' | '4N/5D' | '5N/6D' | '6N/7D' | '7N/8D' | '8N/9D';
export type GroupSizeOption = 'Couple (2 Pax)' | 'Family (4–6 Pax)' | 'Group (7+ Pax)';

export interface ItineraryDay {
  day: number;
  title: string;
  driveDuration: string;
  stops: string[];
  overnight: string;
  notes: string;
}

export interface CircuitPackage {
  id: string;
  code: string;
  region: RegionKey;
  regionLabel: string;
  duration: NightsOption;
  nights: number;
  daysCount: number;
  title: string;
  routeLine: string;
  arrivalHub: string;
  maxAltitude: string;
  permitRequirement: string;
  image: string;
  imageAlt: string;
  highlights: [string, string, string];
  days: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export interface RegionPermitInfo {
  key: RegionKey;
  label: string;
  arrivalHub: string;
  hubCodes: string;
  permitTitle: string;
  permitRule: string;
  leadTimeNote: string;
  partnerTransferNote: string;
}

export const WHATSAPP_NUMBER = '919832188491';
export const WHATSAPP_DISPLAY = '+91 9832188491';
export const BRAND_EMAIL = 'alpineadventure@gmail.com';
export const BRAND_ADDRESS = 'Ward 46, Champasari, Siliguri, West Bengal 734003 (near Hotel Royal Vanilla)';
export const BRAND_LOGO_SRC = '/assets/aistudio/image_e4599017.png';

export const NIGHTS_OPTIONS: NightsOption[] = [
  '3N/4D',
  '4N/5D',
  '5N/6D',
  '6N/7D',
  '7N/8D',
  '8N/9D',
];

export const GROUP_SIZE_OPTIONS: GroupSizeOption[] = [
  'Couple (2 Pax)',
  'Family (4–6 Pax)',
  'Group (7+ Pax)',
];

export const REGION_PERMIT_INFO: Record<RegionKey, RegionPermitInfo> = {
  sikkim: {
    key: 'sikkim',
    label: 'Sikkim',
    arrivalHub: 'Bagdogra Airport (IXB) or New Jalpaiguri (NJP)',
    hubCodes: 'IXB / NJP → Gangtok',
    permitTitle: 'Protected Area Permit (PAP) — East & North Sikkim',
    permitRule:
      'Indian citizens need Voter ID, Passport, or Driving Licence (Aadhaar is not accepted for North Sikkim / Nathula / Tsomgo Lake permits) plus 2 passport photos per traveler. Our Gangtok partner desk files permits one evening prior.',
    leadTimeNote: 'Share ID copies 48 hours before Gangtok arrival.',
    partnerTransferNote:
      'Dedicated local hill vehicle from IXB/NJP to Gangtok, switching to Sikkim-registered mountain SUVs (Innova/Bolero/Xylo) for high-altitude North & East circuits.',
  },
  meghalaya: {
    key: 'meghalaya',
    label: 'Meghalaya',
    arrivalHub: 'Guwahati Airport (GAU) or Guwahati Railway Station',
    hubCodes: 'GAU → Shillong / Sohra',
    permitTitle: 'No Inner Line Permit Required (Valid Govt. Photo ID)',
    permitRule:
      'Indian nationals do not need a special entry permit for Khasi, Jaintia, or Garo Hills. Carry original Aadhaar, Voter ID, or Passport for hotel check-ins and Kaziranga safari counters.',
    leadTimeNote: 'Instant scheduling; book Kaziranga safari slots 7+ days ahead in peak season.',
    partnerTransferNote:
      'Direct Guwahati pickup with vetted Khasi/Assam hill drivers familiar with Cherrapunji fog, Dawki river roads, and Jaintia hairpin climbs.',
  },
  bhutan: {
    key: 'bhutan',
    label: 'Bhutan',
    arrivalHub: 'Bagdogra (IXB) / NJP → Phuentsholing Gate (or Paro Airport PBH)',
    hubCodes: 'IXB / NJP → Phuentsholing → Thimphu',
    permitTitle: 'Bhutan Entry Permit & Sustainable Development Fee (SDF)',
    permitRule:
      'Indian citizens require either a Passport (6+ months validity) or original Voter ID card (children under 18 may travel on an original Birth Certificate; Aadhaar is not valid). Mandatory SDF of INR 1,200 per adult per night (INR 600 for ages 6–11) plus local certified guide.',
    leadTimeNote: 'Pre-file passport/Voter ID copies 7 days prior for smooth Phuentsholing border clearance.',
    partnerTransferNote:
      'Siliguri partner drop to Phuentsholing pedestrian/border terminal, followed by licensed Bhutanese coaster/SUV and certified national guide inside Bhutan.',
  },
  arunachal: {
    key: 'arunachal',
    label: 'Arunachal Pradesh',
    arrivalHub: 'Guwahati Airport (GAU) or Tezpur (TEZ)',
    hubCodes: 'GAU → Bhalukpong → Dirang / Tawang',
    permitTitle: 'Arunachal Inner Line Permit (ILP) + Bum La Border Pass',
    permitRule:
      'Mandatory e-ILP required for all Indian visitors (issued against Aadhaar/Voter ID/Passport and photo). Bum La Pass (Indo-China border) requires a separate DC Office Tawang permit and a local Tawang union SUV booked 1 day ahead.',
    leadTimeNote: 'Submit ID documents 5–7 days prior so e-ILP is cleared before your Guwahati landing.',
    partnerTransferNote:
      'High-clearance Assam/Arunachal hill SUV from Guwahati through Bhalukpong checkpost, Sela Pass (13,700 ft), and Tawang.',
  },
};

export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return `https://wa.me/${WHATSAPP_NUMBER}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildEstimatorQuoteMessage(
  region: RegionKey,
  nights: NightsOption,
  groupSize: GroupSizeOption,
): string {
  const info = REGION_PERMIT_INFO[region];
  return `Hi Alpine Adventures, I'd like a custom trip quote.\nRegion: ${info.label}\nDuration: ${nights}\nGroup Size: ${groupSize}\nArrival Hub: ${info.arrivalHub}\nPlease share a day-by-day plan and vehicle/stay options.`;
}

export function buildPackageQuoteMessage(
  pkg: Pick<CircuitPackage, 'title' | 'duration' | 'regionLabel' | 'arrivalHub'>,
): string {
  return `Hi Alpine Adventures, I'd like to customize and get a quote for "${pkg.duration} ${pkg.title}" (${pkg.regionLabel}, Hub: ${pkg.arrivalHub}). Please share availability and pricing for my travel dates.`;
}

export interface EstimatorRecommendation {
  regionInfo: RegionPermitInfo;
  vehicleGuidance: string;
  whatsappUrl: string;
  exactDurationMatches: number;
}

export function getVehicleGuidance(groupSize: GroupSizeOption, region: RegionKey): string {
  if (groupSize === 'Couple (2 Pax)') {
    if (region === 'arunachal' || region === 'sikkim') {
      return 'Private mountain sedan for foothills/towns or dedicated SUV (Innova/Bolero/Xylo) for high-altitude snow passes.';
    }
    return 'Private AC hill sedan (Dzire/Etios) or mid-size SUV with an experienced local hill driver.';
  }
  if (groupSize === 'Family (4–6 Pax)') {
    return 'Dedicated 6–7 seater hill SUV (Innova Crysta / Ertiga / Scorpio) with roof carrier space for mountain luggage.';
  }
  return '12–17 seater Tempo Traveller (or convoy of two local 4x4/hill SUVs where narrow high passes restrict Tempo access).';
}

export function getEstimatorRecommendation(
  region: RegionKey,
  nights: NightsOption,
  groupSize: GroupSizeOption,
  circuits: CircuitPackage[],
): EstimatorRecommendation {
  const regionInfo = REGION_PERMIT_INFO[region];
  const exactDurationMatches = circuits.filter(
    (c) => c.region === region && c.duration === nights,
  ).length;
  const whatsappUrl = buildWhatsAppUrl(
    buildEstimatorQuoteMessage(region, nights, groupSize),
  );

  return {
    regionInfo,
    vehicleGuidance: getVehicleGuidance(groupSize, region),
    whatsappUrl,
    exactDurationMatches,
  };
}

export function filterCircuitsByRegion(
  circuits: CircuitPackage[],
  activeRegion: RegionFilter,
): CircuitPackage[] {
  if (activeRegion === 'all') {
    return circuits;
  }
  return circuits.filter((circuit) => circuit.region === activeRegion);
}

export function getRegionCounts(
  circuits: CircuitPackage[],
): Record<RegionFilter, number> {
  const counts: Record<RegionFilter, number> = {
    all: circuits.length,
    sikkim: 0,
    meghalaya: 0,
    bhutan: 0,
    arunachal: 0,
  };
  for (const circuit of circuits) {
    counts[circuit.region] += 1;
  }
  return counts;
}
