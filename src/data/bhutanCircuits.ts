import { CircuitPackage } from '../utils/tripPlanner';

const IMG_PARO = '/src/assets/images/bhutan_paro_taktsang_1795767045444.jpg';
const IMG_PUNAKHA = '/src/assets/images/bhutan_punakha_dzong_1795767048707.jpg';

const BHUTAN_BASE_INCLUSIONS = [
  'Siliguri/Bagdogra (IXB)/NJP pickup & drop to Phuentsholing border via vetted Dooars partner cab',
  'Licensed Bhutanese tourism vehicle (SUV / Hyundai Staria / Toyota Coaster) & certified English/Hindi-speaking Bhutanese national guide',
  'Department of Tourism (DoT) certified 3-star / boutique stays across Phuentsholing, Thimphu, Punakha, Paro & Central Valleys with daily breakfast & dinner (MAP)',
  'Complete pre-trip Bhutan Entry Permit filing, route permits (Punakha / Phobjikha / Bumthang) & border handoff assistance',
  'Dedicated Siliguri WhatsApp command desk support before and throughout your Bhutan road journey',
];

const BHUTAN_BASE_EXCLUSIONS = [
  'Bhutan Sustainable Development Fee (SDF) payable directly/via permit portal at official Royal Government of Bhutan rates',
  'Monument & museum entry tickets inside Bhutan (Tiger’s Nest, Punakha Dzong, National Museum, Buddha Dordenma)',
  'Airfare, train fare, lunches, personal travel insurance (mandatory for Bhutan entry), and hot-stone bath add-ons',
  'Tips for Bhutanese driver/guide and personal purchases',
];

export const BHUTAN_CIRCUITS: CircuitPackage[] = [
  {
    id: 'bt-01-thimphu-paro-essentials',
    code: 'BT-01',
    region: 'bhutan',
    regionLabel: 'Bhutan',
    duration: '4N/5D',
    nights: 4,
    daysCount: 5,
    title: 'Thimphu & Paro Valley Essentials',
    routeLine: 'IXB/NJP → Phuentsholing Gate → Thimphu → Paro & Taktsang Tiger’s Nest Hike → Phuentsholing → IXB/NJP',
    arrivalHub: 'Bagdogra (IXB) / NJP → Phuentsholing Gate',
    maxAltitude: '10,240 ft (Paro Taktsang Cliff)',
    permitRequirement:
      'Original Passport (6+ months validity) OR original Voter ID card required for Indian adults (original Birth Certificate for under-18s; Aadhaar not accepted) + mandatory SDF & travel insurance.',
    image: IMG_PARO,
    imageAlt: 'Paro Taktsang Tiger Nest monastery perched on a granite cliff in Bhutan',
    highlights: [
      'Seamless Phuentsholing border handoff from Siliguri cab to licensed Bhutanese vehicle & guide',
      'Thimphu essentials: Buddha Dordenma, Tashichho Dzong & Simply Bhutan craft walk',
      'Guided pine-forest hike to Paro Taktsang (Tiger’s Nest Monastery)',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Dooars Tea Corridor → Phuentsholing Border Immigration',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Coronation Bridge & Dooars Tea Gardens', 'Jaigaon–Phuentsholing Border Gate', 'Immigration Biometric Clearance', 'Bhutanese Guide Handoff'],
        overnight: 'Phuentsholing',
        notes:
          'Arrive at Bagdogra or NJP before noon. Our Siliguri partner drives you across the Dooars plains to the Phuentsholing gate where your Bhutanese guide assists with biometric entry clearance.',
      },
      {
        day: 2,
        title: 'Phuentsholing → Thimphu Highland Ascent & Capital Sights',
        driveDuration: '4.5 – 5 hrs · 150 km',
        stops: ['Chukha Gorge Viewpoint', 'Chuzom River Confluence (3 Stupas)', 'Buddha Dordenma (Kuensel Phodrang)', 'Tashichho Dzong Evening View & Norzin Lam'],
        overnight: 'Thimphu (7,656 ft)',
        notes:
          'Depart by 8:00 AM along the well-paved mountain highway up to Bhutan’s capital. Afternoon sightseeing covers the bronze Buddha overlooking Thimphu valley and the riverside fortress.',
      },
      {
        day: 3,
        title: 'Thimphu Local Heritage → Paro Valley Transfer',
        driveDuration: '1.5 hrs · 55 km',
        stops: ['National Memorial Chorten', 'Motithang Takin Preserve', 'Tamchog Lhakhang Iron-Chain Bridge', 'Paro Rinpung Dzong & Ta Dzong Museum'],
        overnight: 'Paro (7,200 ft)',
        notes:
          'Unrushed morning in Thimphu followed by a short riverside drive along the Paro Chu. Stroll Paro’s timber-fronted main street and rest early ahead of Tiger’s Nest.',
      },
      {
        day: 4,
        title: 'Paro Taktsang (Tiger’s Nest) Hike → Descend to Phuentsholing',
        driveDuration: '4–5 hrs hike + 4.5 hrs evening drive · 145 km',
        stops: ['Taktsang Base Trailhead (7:00 AM start)', 'Cafeteria Viewpoint & Tiger’s Nest Monastery', 'Kyichu Lhakhang (7th-century temple)', 'Scenic Descent to Phuentsholing'],
        overnight: 'Phuentsholing',
        notes:
          'Start hiking at 7:00 AM under cool pine shade to finish by early afternoon, enjoy hot lunch in Paro, and descend to Phuentsholing so your final Indian airport transfer is smooth.',
      },
      {
        day: 5,
        title: 'Phuentsholing → Bagdogra (IXB) / NJP Departure',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Border Exit Stamp', 'Siliguri Partner Cab Pickup at Gate', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Your Siliguri partner cab picks you up directly outside the Phuentsholing border gate for a clean run back to Bagdogra Airport or NJP.',
      },
    ],
    inclusions: BHUTAN_BASE_INCLUSIONS,
    exclusions: BHUTAN_BASE_EXCLUSIONS,
  },
  {
    id: 'bt-02-thimphu-punakha-paro',
    code: 'BT-02',
    region: 'bhutan',
    regionLabel: 'Bhutan',
    duration: '5N/6D',
    nights: 5,
    daysCount: 6,
    title: 'Thimphu, Punakha Dzong & Paro Circuit',
    routeLine: 'IXB/NJP → Phuentsholing → Thimphu → Dochula Pass & Punakha Suspension Bridge → Paro → Phuentsholing → IXB/NJP',
    arrivalHub: 'Bagdogra (IXB) / NJP → Phuentsholing Gate',
    maxAltitude: '10,200 ft (Dochula Pass & Tiger’s Nest)',
    permitRequirement:
      'Original Passport (6+ months validity) or original Voter ID + SDF + travel insurance. Route permit for Punakha cleared simultaneously by our Bhutan partner.',
    image: IMG_PUNAKHA,
    imageAlt: 'Punakha Dzong riverside fortress at the confluence of two turquoise rivers in Bhutan',
    highlights: [
      '108 Druk Wangyal Chortens at Dochula Pass with Eastern Himalayan snow views',
      'Punakha Dzong at the Pho Chu–Mo Chu river confluence & 160m Suspension Bridge',
      'Full Paro Taktsang (Tiger’s Nest) hike with relaxed overnight in Paro valley',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Phuentsholing Border Entry',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Dooars Highway', 'Phuentsholing Immigration Terminal', 'Zangto Pelri Lhakhang'],
        overnight: 'Phuentsholing',
        notes:
          'Smooth Dooars transfer and pre-filed immigration clearance with your Bhutanese guide.',
      },
      {
        day: 2,
        title: 'Phuentsholing → Thimphu Valley & Capital Highlights',
        driveDuration: '4.5 – 5 hrs · 150 km',
        stops: ['Chuzom Confluence', 'Buddha Dordenma', 'Memorial Chorten', 'Tashichho Dzong'],
        overnight: 'Thimphu',
        notes:
          'Scenic ascent to Thimphu with afternoon sightseeing across the capital’s key landmarks.',
      },
      {
        day: 3,
        title: 'Thimphu → Dochula Pass (10,200 ft) → Punakha Dzong',
        driveDuration: '3 hrs · 85 km',
        stops: ['Dochula Pass 108 Chortens', 'Chimi Lhakhang Village Rice-Field Walk', 'Punakha Dzong Fortress', 'Punakha 160m Suspension Bridge'],
        overnight: 'Punakha (4,075 ft)',
        notes:
          'Cross pine-clad Dochula Pass and descend into warm, terraced Punakha valley—Bhutan’s former winter capital.',
      },
      {
        day: 4,
        title: 'Punakha → Dochula Return → Paro Valley',
        driveDuration: '4 hrs · 125 km',
        stops: ['Morning Riverbank Walk in Punakha', 'Lamperi Royal Botanical Park', 'Tamchog Iron Bridge', 'Paro Rinpung Dzong & Ta Dzong'],
        overnight: 'Paro',
        notes:
          'Cross back over Dochula Pass into Paro valley with time to explore Paro’s national museum and wooden cantilever bridge.',
      },
      {
        day: 5,
        title: 'Paro Taktsang (Tiger’s Nest) Hike & Traditional Hot-Stone Bath Evening',
        driveDuration: '4.5–5 hrs hike · 20 km local drive',
        stops: ['Paro Taktsang Monastery Hike', 'Kyichu Lhakhang Temple', 'Optional Bhutanese Farmhouse Hot-Stone Bath'],
        overnight: 'Paro (or descend to Phuentsholing if morning flight next day)',
        notes:
          'Dedicated full day in Paro so you are never rushed after descending from Tiger’s Nest.',
      },
      {
        day: 6,
        title: 'Paro → Phuentsholing → Bagdogra (IXB) / NJP Departure',
        driveDuration: '8.5 – 9 hrs combined (early start) or Paro Flight option',
        stops: ['Early 6:30 AM Paro Departure', 'Phuentsholing Border Exit', 'Direct Dooars Run to IXB / NJP'],
        overnight: 'Departure',
        notes:
          'Ideal for late evening flights/trains from Bagdogra or NJP—or upgrade to 6N/7D to break the return night in Phuentsholing.',
      },
    ],
    inclusions: BHUTAN_BASE_INCLUSIONS,
    exclusions: BHUTAN_BASE_EXCLUSIONS,
  },
  {
    id: 'bt-03-western-bhutan-haa',
    code: 'BT-03',
    region: 'bhutan',
    regionLabel: 'Bhutan',
    duration: '6N/7D',
    nights: 6,
    daysCount: 7,
    title: 'Western Bhutan & Haa Valley Cultural Route',
    routeLine: 'IXB/NJP → Phuentsholing → Thimphu → Punakha → Chele La Pass & Haa Valley → Paro → Phuentsholing → IXB/NJP',
    arrivalHub: 'Bagdogra (IXB) / NJP → Phuentsholing Gate',
    maxAltitude: '13,084 ft (Chele La Pass)',
    permitRequirement:
      'Original Passport / Voter ID + SDF + travel insurance. Special route endorsements for Punakha & Haa Valley pre-arranged by our Bhutan partner desk.',
    image: IMG_PARO,
    imageAlt: 'Bhutan mountain monastery framed by drifting pine valley mist',
    highlights: [
      'Cross Chele La Pass (13,084 ft), Bhutan’s highest motorable road, into quiet Haa Valley',
      'Visit Haa’s twin Black & White Temples (Lhakhang Karpo & Nagpo) far from tour bus crowds',
      'Complete Western Bhutan loop with Thimphu, Punakha Dzong & Paro Tiger’s Nest',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Phuentsholing Immigration & Overnight',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Dooars Tea Drive', 'Phuentsholing Border Formalities'],
        overnight: 'Phuentsholing',
        notes:
          'Border crossing and permit verification with your Bhutanese guide.',
      },
      {
        day: 2,
        title: 'Phuentsholing → Thimphu Valley Sightseeing',
        driveDuration: '4.5 – 5 hrs · 150 km',
        stops: ['Chuzom Confluence', 'Buddha Dordenma', 'Motithang Takin Preserve', 'Tashichho Dzong'],
        overnight: 'Thimphu',
        notes:
          'Full morning climb followed by relaxed afternoon sights in Thimphu.',
      },
      {
        day: 3,
        title: 'Thimphu → Dochula Pass → Punakha Valley',
        driveDuration: '3 hrs · 85 km',
        stops: ['Dochula Pass 108 Chortens', 'Chimi Lhakhang', 'Punakha Dzong', 'Punakha Suspension Bridge'],
        overnight: 'Punakha',
        notes:
          'Scenic mountain pass crossing into lush subtropical Punakha.',
      },
      {
        day: 4,
        title: 'Punakha → Paro Valley Heritage Trail',
        driveDuration: '4 hrs · 125 km',
        stops: ['Dochula Morning Coffee', 'Paro Rinpung Dzong', 'National Museum (Ta Dzong)', 'Paro Town Walk'],
        overnight: 'Paro',
        notes:
          'Relaxed transfer to Paro with free evening to browse local Bhutanese textiles and bakeries.',
      },
      {
        day: 5,
        title: 'Paro → Chele La Pass (13,084 ft) → Haa Valley Cultural Excursion',
        driveDuration: '5 – 5.5 hrs round trip · 130 km',
        stops: ['Chele La Prayer Flag Ridge (Mt. Jomolhari views)', 'Lhakhang Karpo (White Temple)', 'Lhakhang Nagpo (Black Temple)', 'Haa Farmhouse Buckwheat Hoentay Lunch'],
        overnight: 'Paro',
        notes:
          'Drive up through blue-pine and rhododendron forest to Chele La Pass before dropping into serene Haa Valley and returning to Paro by late afternoon.',
      },
      {
        day: 6,
        title: 'Paro Taktsang (Tiger’s Nest) Hike → Descend to Phuentsholing',
        driveDuration: '4.5 hrs hike + 4.5 hrs drive · 145 km',
        stops: ['Tiger’s Nest Monastery Hike', 'Kyichu Lhakhang', 'Evening Descent to Phuentsholing'],
        overnight: 'Phuentsholing',
        notes:
          'Morning ascent to Paro Taktsang, hot lunch in town, and comfortable drive down to Phuentsholing.',
      },
      {
        day: 7,
        title: 'Phuentsholing → Bagdogra (IXB) / NJP Departure',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Border Exit', 'Dooars Highway', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Unrushed final morning return to Bagdogra Airport or NJP.',
      },
    ],
    inclusions: BHUTAN_BASE_INCLUSIONS,
    exclusions: BHUTAN_BASE_EXCLUSIONS,
  },
  {
    id: 'bt-04-phobjikha-dragon-kingdom',
    code: 'BT-04',
    region: 'bhutan',
    regionLabel: 'Bhutan',
    duration: '7N/8D',
    nights: 7,
    daysCount: 8,
    title: 'Phobjikha Glacial Valley & Dragon Kingdom',
    routeLine: 'IXB/NJP → Phuentsholing → Thimphu → Punakha → Phobjikha Valley → Paro Tiger’s Nest → Phuentsholing → IXB/NJP',
    arrivalHub: 'Bagdogra (IXB) / NJP → Phuentsholing Gate',
    maxAltitude: '10,800 ft (Lawala Pass & Gangtey)',
    permitRequirement:
      'Original Passport / Voter ID + SDF + travel insurance. Extended route permit covering Wangdue & Phobjikha pre-arranged by our Bhutan partner.',
    image: IMG_PUNAKHA,
    imageAlt: 'Traditional Bhutanese fortress beside turquoise rivers and wooded mountains',
    highlights: [
      'Overnight in the wide, wire-free glacial bowl of Phobjikha (Gangtey) Valley',
      'Walk the flat 2-hour Gangtey Nature Trail & Black-Necked Crane Conservation Centre',
      'Unrushed pace through Thimphu, Punakha Dzong, Paro Valley & Tiger’s Nest',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Phuentsholing Border Entry',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Dooars Plains', 'Phuentsholing Immigration Clearance'],
        overnight: 'Phuentsholing',
        notes:
          'Siliguri partner drop to border gate and handoff to Bhutanese team.',
      },
      {
        day: 2,
        title: 'Phuentsholing → Thimphu Capital Sights',
        driveDuration: '4.5 – 5 hrs · 150 km',
        stops: ['Chuzom Confluence', 'Buddha Dordenma', 'National Memorial Chorten', 'Craft Bazaar'],
        overnight: 'Thimphu',
        notes:
          'Climb to Thimphu with afternoon sightseeing.',
      },
      {
        day: 3,
        title: 'Thimphu → Dochula Pass → Punakha Valley',
        driveDuration: '3 hrs · 85 km',
        stops: ['Dochula Pass', 'Chimi Lhakhang', 'Punakha Dzong', 'Punakha Suspension Bridge'],
        overnight: 'Punakha',
        notes:
          'Settle into warm riverside Punakha after crossing Dochula.',
      },
      {
        day: 4,
        title: 'Punakha → Lawala Pass → Phobjikha (Gangtey) Glacial Valley',
        driveDuration: '3 – 3.5 hrs · 80 km',
        stops: ['Wangdue Phodrang Ridge', 'Gangtey Goenpa Monastery', 'Gangtey Nature Trail Walk', 'Black-Necked Crane Information Centre'],
        overnight: 'Phobjikha Valley (9,840 ft)',
        notes:
          'Enter one of Bhutan’s most tranquil conservation valleys—home to migratory Black-Necked Cranes from late October through February.',
      },
      {
        day: 5,
        title: 'Phobjikha Valley → Dochula → Paro Valley',
        driveDuration: '5.5 – 6 hrs · 180 km',
        stops: ['Morning Mist over Phobjikha Marshlands', 'Dochula Lunch Halt', 'Paro Valley Arrival'],
        overnight: 'Paro',
        notes:
          'Cross back across central passes into Paro for two unhurried nights.',
      },
      {
        day: 6,
        title: 'Paro Taktsang (Tiger’s Nest) Monastery Hike & Kyichu Lhakhang',
        driveDuration: '4.5–5 hrs hike',
        stops: ['Tiger’s Nest Monastery Hike', 'Kyichu Lhakhang', 'Paro Rinpung Dzong & Riverside Walk'],
        overnight: 'Paro',
        notes:
          'Full day dedicated to Paro’s cliffside monastery and ancient valley temples.',
      },
      {
        day: 7,
        title: 'Paro → Optional Chele La Excursion → Phuentsholing',
        driveDuration: '4.5 hrs direct (or +2.5 hrs with Chele La) · 145 km',
        stops: ['Ta Dzong National Museum', 'Scenic Descent via Chukha', 'Phuentsholing Final Evening'],
        overnight: 'Phuentsholing',
        notes:
          'Leisurely descent back to the border town so you wake rested for your departure transfer.',
      },
      {
        day: 8,
        title: 'Phuentsholing → Bagdogra (IXB) / NJP Departure',
        driveDuration: '4 – 4.5 hrs · 165 km',
        stops: ['Border Exit', 'Dooars Highway', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Direct return drop to Bagdogra Airport or NJP.',
      },
    ],
    inclusions: BHUTAN_BASE_INCLUSIONS,
    exclusions: BHUTAN_BASE_EXCLUSIONS,
  },
  {
    id: 'bt-05-central-bhutan-bumthang',
    code: 'BT-05',
    region: 'bhutan',
    regionLabel: 'Bhutan',
    duration: '8N/9D',
    nights: 8,
    daysCount: 9,
    title: 'Central Bhutan Bumthang & Trongsa Heritage Trail',
    routeLine: 'Paro/Phuentsholing → Thimphu → Punakha → Trongsa Dzong → Bumthang Valley → Paro → Departure',
    arrivalHub: 'Paro Airport (PBH) or Phuentsholing via IXB/NJP',
    maxAltitude: '11,235 ft (Pele La & Yotong La Passes)',
    permitRequirement:
      'Original Passport (6+ months validity) or original Voter ID + SDF + travel insurance. Central Bhutan permits (Trongsa & Bumthang) pre-processed by our partner.',
    image: IMG_PARO,
    imageAlt: 'Highland Bhutanese monastic architecture above misty pine valleys',
    highlights: [
      'Cross Pele La & Yotong La passes into Bumthang—Bhutan’s spiritual heartland',
      'Explore Trongsa Dzong (ancestral seat of Bhutanese royalty) & Jakar Valley temples',
      'Full Western & Central sweep concluding with Paro Taktsang (Tiger’s Nest)',
    ],
    days: [
      {
        day: 1,
        title: 'Paro Airport (PBH) or Phuentsholing Arrival → Thimphu',
        driveDuration: '1.5 hrs (from Paro) or 5 hrs (from Phuentsholing)',
        stops: ['Arrival Handoff with Bhutanese Guide', 'Chuzom Confluence', 'Thimphu Evening Walk'],
        overnight: 'Thimphu',
        notes:
          'Flexible arrival routing—fly directly into Paro (PBH) or enter overland from Phuentsholing via Bagdogra.',
      },
      {
        day: 2,
        title: 'Thimphu Heritage → Dochula Pass → Punakha',
        driveDuration: '3 hrs · 85 km',
        stops: ['Buddha Dordenma', 'Dochula Pass 108 Chortens', 'Punakha Dzong', 'Suspension Bridge'],
        overnight: 'Punakha',
        notes:
          'Capital highlights in the morning followed by Punakha’s riverside dzong.',
      },
      {
        day: 3,
        title: 'Punakha → Pele La Pass → Trongsa Dzong',
        driveDuration: '5 – 5.5 hrs · 140 km',
        stops: ['Pele La Pass (11,220 ft)', 'Chendebji Chorten (Nepalese-style Stupa)', 'Trongsa Dzong & Ta Dzong Watchtower Museum'],
        overnight: 'Trongsa',
        notes:
          'Journey across the Black Mountain range to dramatic Trongsa Dzong perched above the Mangde Chu gorge.',
      },
      {
        day: 4,
        title: 'Trongsa → Yotong La Pass → Bumthang (Jakar Valley)',
        driveDuration: '3 hrs · 70 km',
        stops: ['Yotong La Pass (11,235 ft)', 'Chumey Yathra Wool-Weaving Village', 'Jakar Dzong'],
        overnight: 'Bumthang (Jakar)',
        notes:
          'Enter the open pine valleys and buckwheat fields of Bumthang—the oldest cultural belt in Bhutan.',
      },
      {
        day: 5,
        title: 'Bumthang Ancient Temples, Mebar Tsho & Swiss Cheese Farm',
        driveDuration: '3 – 4 hrs local valley loop · 45 km',
        stops: ['Jambay Lhakhang (7th century)', 'Kurjey Lhakhang', 'Tamshing Monastery', 'Mebar Tsho (Burning Lake) & Bumthang Cheese/Brewery'],
        overnight: 'Bumthang (Jakar)',
        notes:
          'Unhurried heritage loop through Bumthang’s sacred monastic valleys and alpine farmsteads.',
      },
      {
        day: 6,
        title: 'Bumthang → Phobjikha (Gangtey) Glacial Valley',
        driveDuration: '6 – 6.5 hrs · 170 km',
        stops: ['Yotong La & Pele La Return Crossing', 'Gangtey Monastery', 'Phobjikha Valley Evening'],
        overnight: 'Phobjikha Valley',
        notes:
          'Break the westward return cleanly inside quiet Phobjikha Valley.',
      },
      {
        day: 7,
        title: 'Phobjikha → Dochula → Paro Valley',
        driveDuration: '5.5 – 6 hrs · 180 km',
        stops: ['Gangtey Nature Walk', 'Dochula Pass', 'Paro Rinpung Dzong & Town'],
        overnight: 'Paro',
        notes:
          'Return to Paro valley with time to prepare for tomorrow’s Tiger’s Nest hike.',
      },
      {
        day: 8,
        title: 'Paro Taktsang (Tiger’s Nest) Monastery Hike & Kyichu Lhakhang',
        driveDuration: '4.5–5 hrs hike',
        stops: ['Tiger’s Nest Monastery Hike', 'Kyichu Lhakhang', 'Farewell Bhutanese Dinner'],
        overnight: 'Paro',
        notes:
          'Crowning hike of the expedition with relaxed final evening in Paro.',
      },
      {
        day: 9,
        title: 'Paro Airport (PBH) Departure (or Overland Descent to Phuentsholing/IXB)',
        driveDuration: '30 mins to PBH (or overland extension)',
        stops: ['Breakfast Check-out', 'Departure Transfer'],
        overnight: 'Departure',
        notes:
          'Fly out directly from Paro Airport or add 1 overland border night in Phuentsholing for IXB/NJP return.',
      },
    ],
    inclusions: BHUTAN_BASE_INCLUSIONS,
    exclusions: BHUTAN_BASE_EXCLUSIONS,
  },
];
