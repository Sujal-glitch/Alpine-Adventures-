import { CircuitPackage } from '../utils/tripPlanner';

const IMG_FALLS = '/src/assets/images/meghalaya_cherrapunji_falls_1795767045247.jpg';
const IMG_DAWKI = '/src/assets/images/meghalaya_dawki_river_1795767046037.jpg';

const MEGHALAYA_BASE_INCLUSIONS = [
  'Private Guwahati Airport (GAU) / Railway Station pickup & drop via vetted Assam-Meghalaya local hill drivers',
  'Clean, verified boutique stays & hillside homestays in Shillong, Sohra (Cherrapunji), Dawki/Jowai & Kaziranga',
  'Daily breakfast at all stays (dinner included at Kaziranga lodges where applicable)',
  'All interstate road taxes, parking charges, toll fees & driver night allowances',
  'Direct Siliguri-Guwahati WhatsApp coordination for live trail, weather & safari slot updates',
];

const MEGHALAYA_BASE_EXCLUSIONS = [
  'Flights, train tickets, lunches, and personal meals not mentioned',
  'Local Khasi village entry tickets, cave entry fees, Dawki country boat charges & trekking guide fees at Nongriat',
  'Kaziranga National Park Jeep / Elephant safari fees (pre-booked at official forest counter rates on request)',
  'Personal expenses, camera fees, and travel insurance',
];

export const MEGHALAYA_CIRCUITS: CircuitPackage[] = [
  {
    id: 'mg-01-shillong-cherrapunji',
    code: 'MG-01',
    region: 'meghalaya',
    regionLabel: 'Meghalaya',
    duration: '3N/4D',
    nights: 3,
    daysCount: 4,
    title: 'Shillong & Cherrapunji Cloud Trail',
    routeLine: 'GAU → Umiam Lake → Shillong → Nohkalikai Falls & Mawsmai Cave → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '6,449 ft (Shillong Peak Ridge)',
    permitRequirement:
      'No special entry permit required for Indian citizens. Carry original Govt. photo ID (Aadhaar / Voter ID / Passport) for hotel registration.',
    image: IMG_FALLS,
    imageAlt: 'Nohkalikai Waterfall cascading off emerald cliffs in Cherrapunji Meghalaya',
    highlights: [
      'Umiam Lake pine-shore halt & Shillong heritage cafes around Police Bazar',
      'Sohra (Cherrapunji) waterfall amphitheatre: Nohkalikai, Seven Sisters & Wei Sawdong',
      'Guided walk through illuminated limestone galleries inside Mawsmai & Arwah Caves',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Umiam Lake → Shillong Arrival',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Nongpoh Highway Halt', 'Umiam Lake (Barapani) Viewpoint', 'Ward’s Lake & Don Bosco Museum', 'Police Bazar Evening'],
        overnight: 'Shillong',
        notes:
          'Arrive at Guwahati before 1:00 PM for an unhurried four-lane climb up NH-6 into the Khasi Hills. Pause at Umiam Lake for golden-hour light before checking into your Shillong stay.',
      },
      {
        day: 2,
        title: 'Shillong → Mawkdok Dympep Valley → Cherrapunji (Sohra)',
        driveDuration: '3 – 3.5 hrs driving + stops · 65 km',
        stops: ['Elephant Falls', 'Mawkdok Dympep Valley Bridge', 'Wei Sawdong Three-Tier Waterfall', 'Arwah Fossil Cave & Seven Sisters Falls'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Leave Shillong by 8:00 AM to beat plateau mist. Descend the bamboo trail to Wei Sawdong’s turquoise pool and check into a cliff-edge Sohra resort by late afternoon.',
      },
      {
        day: 3,
        title: 'Nohkalikai Falls, Mawsmai Cave & Return to Shillong',
        driveDuration: '3 – 3.5 hrs driving + stops · 70 km',
        stops: ['Nohkalikai Falls Morning Clearing', 'Mawsmai Limestone Cave', 'Eco Park Plateau Edge', 'Laitlum Grand Canyon Sunset', 'Return to Shillong'],
        overnight: 'Shillong',
        notes:
          'Catch Nohkalikai Falls before 9:30 AM when the gorge is clearest, explore Mawsmai Cave, and detour via the grassy cliff edge of Laitlum Canyon on the way back to Shillong.',
      },
      {
        day: 4,
        title: 'Shillong → Guwahati Airport (GAU) Departure',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Morning Breakfast', 'Umiam Lake Final Pass', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Start at least 5.5 hours prior to flight departure to allow comfortable buffer for Shillong–Jorabat highway traffic.',
      },
    ],
    inclusions: MEGHALAYA_BASE_INCLUSIONS,
    exclusions: MEGHALAYA_BASE_EXCLUSIONS,
  },
  {
    id: 'mg-02-cherrapunji-dawki-mawlynnong',
    code: 'MG-02',
    region: 'meghalaya',
    regionLabel: 'Meghalaya',
    duration: '4N/5D',
    nights: 4,
    daysCount: 5,
    title: 'Cherrapunji, Dawki & Mawlynnong Cleanest Village',
    routeLine: 'GAU → Shillong → Cherrapunji → Mawlynnong Living Root Bridge & Dawki Umngot River → Shillong → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '5,000 ft (East Khasi Plateau)',
    permitRequirement:
      'No special permit required for Indian nationals. Carry valid Govt. photo ID for stays and India-Bangladesh border viewpoint near Tamabil/Dawki.',
    image: IMG_DAWKI,
    imageAlt: 'Crystal clear emerald Umngot river at Dawki with wooden country boats',
    highlights: [
      'Morning country-boat glide over transparent waters of the Umngot River in Dawki/Shnongpdeng',
      'Walk the single-decker Living Root Bridge in Riwai & manicured lanes of Mawlynnong',
      'Full Sohra plateau waterfalls, limestone caves & Umiam Lake stopover',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Umiam Lake → Shillong',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Umiam Lake Viewpoint', 'Cathedral of Mary Help of Christians', 'Police Bazar Cafes'],
        overnight: 'Shillong',
        notes:
          'Direct pickup from Guwahati airport/station with your local Khasi/Assam hill driver and evening orientation in Shillong.',
      },
      {
        day: 2,
        title: 'Shillong → Cherrapunji Waterfalls & Limestone Caves',
        driveDuration: '3.5 hrs driving + stops · 65 km',
        stops: ['Mawkdok Valley Viewpoint', 'Nohkalikai Falls', 'Mawsmai Cave', 'Seven Sisters Falls & Garden of Caves'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Full plateau exploration across Sohra’s canyons and caves with overnight stay right on the Cherrapunji ridge.',
      },
      {
        day: 3,
        title: 'Cherrapunji → Mawlynnong Village → Riwai Root Bridge → Dawki',
        driveDuration: '4.5 – 5 hrs · 115 km',
        stops: ['Riwai Single-Decker Living Root Bridge', 'Mawlynnong Village Walk & Bamboo Sky View', 'Dawki Suspension Bridge', 'Shnongpdeng Riverside Evening'],
        overnight: 'Dawki / Shnongpdeng',
        notes:
          'Drive along the southern border ridge to Asia’s cleanest village and descend into the lush Umngot river gorge by late afternoon.',
      },
      {
        day: 4,
        title: 'Dawki Umngot River Boating → Shillong via Laitlum Canyon',
        driveDuration: '4 – 4.5 hrs · 95 km',
        stops: ['Morning Umngot River Country Boat Ride', 'Tamabil Border Zero Point', 'Laitlum Grand Canyon Viewpoint', 'Shillong Return'],
        overnight: 'Shillong',
        notes:
          'Early morning boating offers the clearest water visibility (peak clarity November to March). Ascend back to Shillong via the dramatic cliff pastures of Laitlum.',
      },
      {
        day: 5,
        title: 'Shillong → Guwahati (GAU) Departure',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Morning Breakfast', 'Don Bosco Museum (if flight is late afternoon)', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Smooth highway descent back to Guwahati for your onward flight or train.',
      },
    ],
    inclusions: MEGHALAYA_BASE_INCLUSIONS,
    exclusions: MEGHALAYA_BASE_EXCLUSIONS,
  },
  {
    id: 'mg-03-double-decker-jaintia',
    code: 'MG-03',
    region: 'meghalaya',
    regionLabel: 'Meghalaya',
    duration: '5N/6D',
    nights: 5,
    daysCount: 6,
    title: 'Double-Decker Root Bridge & Jaintia Hills',
    routeLine: 'GAU → Shillong → Cherrapunji → Nongriat Double-Decker Trek → Krang Suri Falls & Dawki → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '5,200 ft (Khasi & Jaintia Highlands)',
    permitRequirement:
      'No special permit required for Indian travelers. Good gripping trekking shoes and light daypacks strongly advised for Nongriat’s 3,500 stone steps.',
    image: IMG_FALLS,
    imageAlt: 'Highland waterfalls and dense subtropical canyon cliffs in East Khasi Hills',
    highlights: [
      'Guided day trek down 3,500 stone steps to Nongriat’s Double-Decker Living Root Bridge',
      'Swim in the electric-blue plunge pool of Krang Suri Falls in Jaintia Hills',
      'Umngot River boating at Shnongpdeng & Mawlynnong village trail',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Umiam Lake → Shillong',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Umiam Lake', 'Ward’s Lake', 'Laitumkhrah Local Eateries'],
        overnight: 'Shillong',
        notes:
          'Arrival transfer to Shillong. Prep light daypacks for the upcoming Cherrapunji trek.',
      },
      {
        day: 2,
        title: 'Shillong → Sohra Waterfalls & Caves → Tyrna Road',
        driveDuration: '3.5 hrs driving + stops · 65 km',
        stops: ['Elephant Falls', 'Nohkalikai Falls', 'Wei Sawdong Falls', 'Arwah Cave'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Cover Sohra’s main waterfalls on Day 2 and rest early so your legs are fresh for the Nongriat hike.',
      },
      {
        day: 3,
        title: 'Tyrna Village → Nongriat Double-Decker Living Root Bridge Trek',
        driveDuration: '1 hr drive + 5–6 hrs round-trip trek · 7 km trail',
        stops: ['Tyrna Trailhead (7:00 AM start)', 'Wire Suspension Bridges', 'Umshiang Double-Decker Living Root Bridge', 'Optional Rainbow Falls Extension (add 2.5 hrs)'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Your driver drops you right at Tyrna trailhead at 7:00 AM and waits until your return. Cross two swaying steel bridges through rainforest to reach the centuries-old woven Ficus elastica root bridge.',
      },
      {
        day: 4,
        title: 'Cherrapunji → Mawlynnong → Dawki & Shnongpdeng',
        driveDuration: '4.5 hrs · 115 km',
        stops: ['Riwai Living Root Bridge', 'Mawlynnong Village', 'Shnongpdeng Umngot Riverfront'],
        overnight: 'Shnongpdeng / Dawki',
        notes:
          'Easy recovery drive along the southern escarpment after yesterday’s hike, settling beside the quiet Umngot river.',
      },
      {
        day: 5,
        title: 'Umngot Boating → Krang Suri Falls (Jaintia Hills) → Shillong',
        driveDuration: '5.5 hrs · 145 km',
        stops: ['Morning Umngot Boat Ride', 'Phe Phe Falls Viewpoint', 'Krang Suri Turquoise Waterfall (Life-jacket swim)', 'Return to Shillong'],
        overnight: 'Shillong',
        notes:
          'Head east into the Jaintia Hills to reach Krang Suri Falls before midday rush, then loop back to Shillong by evening.',
      },
      {
        day: 6,
        title: 'Shillong → Guwahati (GAU) Departure',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Morning Breakfast', 'Highway Descent to Guwahati', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Direct return to Guwahati airport or railway station.',
      },
    ],
    inclusions: MEGHALAYA_BASE_INCLUSIONS,
    exclusions: MEGHALAYA_BASE_EXCLUSIONS,
  },
  {
    id: 'mg-04-meghalaya-kaziranga',
    code: 'MG-04',
    region: 'meghalaya',
    regionLabel: 'Meghalaya',
    duration: '6N/7D',
    nights: 6,
    daysCount: 7,
    title: 'Meghalaya & Kaziranga One-Horned Rhino Loop',
    routeLine: 'GAU → Shillong → Cherrapunji → Dawki → Kaziranga National Park Jeep Safari → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '5,000 ft (Khasi Hills) → Brahmaputra Floodplains',
    permitRequirement:
      'No state entry permit needed. Original Govt. ID required at Kaziranga Forest Department safari counters (park open November to April).',
    image: IMG_DAWKI,
    imageAlt: 'Transparent green waters of Dawki gorge surrounded by forested Meghalaya hills',
    highlights: [
      'Combine Khasi Hills waterfalls & Dawki river with Assam’s UNESCO Kaziranga grasslands',
      'Morning & afternoon Kaziranga National Park Jeep Safaris (Central & Western Ranges)',
      'Seamless Meghalaya-to-Assam highway loop with one dedicated vehicle throughout',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Umiam Lake → Shillong',
        driveDuration: '3.5 – 4 hrs · 120 km',
        stops: ['Umiam Lake Viewpoint', 'Ward’s Lake', 'Police Bazar Evening'],
        overnight: 'Shillong',
        notes:
          'Meet your driver at Guwahati and climb straight into Shillong.',
      },
      {
        day: 2,
        title: 'Shillong → Cherrapunji Waterfalls & Caves',
        driveDuration: '3.5 hrs driving + stops · 65 km',
        stops: ['Mawkdok Valley Bridge', 'Nohkalikai Falls', 'Mawsmai Cave', 'Seven Sisters Falls'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Full plateau exploration across Sohra’s dramatic limestone cliffs and waterfalls.',
      },
      {
        day: 3,
        title: 'Cherrapunji → Mawlynnong → Dawki Umngot River → Shillong',
        driveDuration: '6.5 – 7 hrs · 195 km',
        stops: ['Riwai Living Root Bridge', 'Mawlynnong Cleanest Village', 'Dawki Umngot Boating', 'Evening Return to Shillong'],
        overnight: 'Shillong',
        notes:
          'Early 7:30 AM start covers Mawlynnong and Dawki boating before returning to Shillong to position for the Kaziranga drive.',
      },
      {
        day: 4,
        title: 'Shillong → Krang Suri / Jowai → Kaziranga National Park',
        driveDuration: '6.5 – 7 hrs · 265 km',
        stops: ['Shillong Bypass', 'Nagaon Tea Belt Lunch Halt', 'Kaziranga Kohora Range Check-in'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Descend from the Khasi hills onto the Brahmaputra valley highway into Kaziranga’s tea-fringed wildlife lodges.',
      },
      {
        day: 5,
        title: 'Kaziranga National Park — Morning Elephant / Jeep & Afternoon Jeep Safari',
        driveDuration: 'Two 3-hr forest safaris',
        stops: ['Western (Bagori) Range Dawn Safari — One-Horned Rhinos & Swamp Deer', 'Kaziranga Orchid & Biodiversity Park', 'Central (Kohora) Range Afternoon Jeep Safari'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Explore two distinct grassland and wetland ranges to maximize sightings of Greater One-Horned Rhinoceros, wild water buffalo, elephants, and hornbills.',
      },
      {
        day: 6,
        title: 'Kaziranga → Guwahati Riverfront & Kamakhya Temple',
        driveDuration: '4.5 – 5 hrs · 215 km',
        stops: ['Morning Tea Garden Walk', 'Highway Return to Guwahati', 'Brahmaputra Sunset Cruise (optional)'],
        overnight: 'Guwahati',
        notes:
          'Return to Guwahati by afternoon with optional evening walk or cruise along the Brahmaputra.',
      },
      {
        day: 7,
        title: 'Morning Kamakhya Darshan (Optional) → Guwahati Airport (GAU) Drop',
        driveDuration: '1 – 1.5 hrs local transfer',
        stops: ['Optional Kamakhya Temple Visit', 'GAU Airport Drop-off'],
        overnight: 'Departure',
        notes:
          'Easy airport transfer from your Guwahati hotel with zero highway anxiety.',
      },
    ],
    inclusions: MEGHALAYA_BASE_INCLUSIONS,
    exclusions: MEGHALAYA_BASE_EXCLUSIONS,
  },
  {
    id: 'mg-05-complete-khasi-jaintia-garo',
    code: 'MG-05',
    region: 'meghalaya',
    regionLabel: 'Meghalaya',
    duration: '7N/8D',
    nights: 7,
    daysCount: 8,
    title: 'Complete Khasi, Jaintia & Garo Foothills Expedition',
    routeLine: 'GAU → Shillong → Cherrapunji → Nongriat → Dawki → Jowai & Krang Suri → Kaziranga → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '6,449 ft (Khasi Crest) → Jaintia Plateau & Kaziranga',
    permitRequirement:
      'No state ILP needed for Indian visitors. Carry original Govt. photo ID for hotels and Kaziranga National Park safaris.',
    image: IMG_FALLS,
    imageAlt: 'Misty highland cliffs and plunging waterfall in Meghalaya',
    highlights: [
      'Deepest Meghalaya circuit linking Sohra, Nongriat Root Bridge, Dawki & Jowai highlands',
      'Jaintia Hills immersion: Krang Suri, Phe Phe Falls & Nartiang ancient monoliths',
      'Concludes with Kaziranga National Park Jeep Safaris & Brahmaputra plains return',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → West Khasi Foothill Rim → Shillong',
        driveDuration: '4 hrs · 125 km',
        stops: ['Umiam Lake Stop', 'Mawphlang Sacred Grove Intro / Shillong Check-in'],
        overnight: 'Shillong',
        notes:
          'Arrival transfer from Guwahati with relaxed first evening in Shillong.',
      },
      {
        day: 2,
        title: 'Shillong → Mawphlang Sacred Forest → Cherrapunji (Sohra)',
        driveDuration: '3.5 – 4 hrs · 80 km',
        stops: ['Mawphlang Sacred Grove (Local Khasi Guide Walk)', 'Nohkalikai Falls', 'Wei Sawdong Falls', 'Mawsmai Cave'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Step into an untouched 800-year-old Khasi sacred forest before reaching the waterfalls of Sohra.',
      },
      {
        day: 3,
        title: 'Nongriat Double-Decker Living Root Bridge Full-Day Hike',
        driveDuration: '1 hr drive + 5–6 hrs trek',
        stops: ['Tyrna Trailhead', 'Double-Decker Root Bridge', 'Natural Lagoon Swim', 'Optional Rainbow Falls'],
        overnight: 'Cherrapunji (Sohra)',
        notes:
          'Dedicated full day for Meghalaya’s signature living root bridge hike with evening rest back in Sohra.',
      },
      {
        day: 4,
        title: 'Cherrapunji → Mawlynnong → Dawki & Shnongpdeng',
        driveDuration: '4.5 hrs · 115 km',
        stops: ['Riwai Root Bridge', 'Mawlynnong Cleanest Village', 'Dawki Bridge', 'Shnongpdeng Riverbank'],
        overnight: 'Dawki / Shnongpdeng',
        notes:
          'Unrushed southern border road to spend the night beside the clear Umngot waters.',
      },
      {
        day: 5,
        title: 'Dawki Boating → Jowai → Krang Suri & Phe Phe Falls',
        driveDuration: '4.5 hrs · 105 km',
        stops: ['Morning Umngot Boat Ride', 'Krang Suri Waterfall', 'Phe Phe Two-Tier Falls', 'Nartiang Monoliths (Jaintia Hills)'],
        overnight: 'Jowai / Shillong',
        notes:
          'Explore the Jaintia Hills plateau—less crowded than Sohra, with crystal blue pools and prehistoric monolith clusters.',
      },
      {
        day: 6,
        title: 'Jaintia Highlands → Kaziranga National Park',
        driveDuration: '6 – 6.5 hrs · 255 km',
        stops: ['Scenic Descent to Assam Plains', 'Nagaon Lunch Stop', 'Kaziranga Lodge Check-in & Cultural Evening'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Direct cross-state transfer from Meghalaya’s highlands to the Kaziranga sanctuary edge.',
      },
      {
        day: 7,
        title: 'Kaziranga National Park Dual Range Jeep Safaris',
        driveDuration: 'Two 3-hr forest drives',
        stops: ['Morning Western Range Safari', 'Kaziranga Orchid Park & Local Assamese Thali Lunch', 'Afternoon Central Range Jeep Safari'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Full wildlife day inside Kaziranga with dedicated forest jeep slots coordinated ahead of time.',
      },
      {
        day: 8,
        title: 'Kaziranga → Guwahati Airport (GAU) Departure',
        driveDuration: '4.5 – 5 hrs · 215 km',
        stops: ['Early Breakfast', 'Direct Highway Drop to GAU Airport'],
        overnight: 'Departure',
        notes:
          'Book flights departing after 3:00 PM from Guwahati for a comfortable direct drive from Kaziranga.',
      },
    ],
    inclusions: MEGHALAYA_BASE_INCLUSIONS,
    exclusions: MEGHALAYA_BASE_EXCLUSIONS,
  },
];
