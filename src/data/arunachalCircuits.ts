import { CircuitPackage } from '../utils/tripPlanner';

const IMG_TAWANG = '/src/assets/images/arunachal_tawang_monastery_1795767048807.jpg';
const IMG_SELA = '/src/assets/images/arunachal_sela_pass_1795767049547.jpg';

const ARUNACHAL_BASE_INCLUSIONS = [
  'Private high-clearance Assam/Arunachal hill SUV (Innova/Scorpio/Bolero) from Guwahati (GAU) via vetted local partner network',
  'Clean, verified mountain hotels & Monpa boutique homestays across Dirang, Tawang, Bomdila, Ziro & Kaziranga with daily breakfast & dinner (MAP in hills)',
  'Pre-arranged Arunachal Pradesh Inner Line Permit (e-ILP) cleared before your Guwahati arrival',
  'All toll taxes, checkpost formalities, hill driver allowances & daily Siliguri WhatsApp support',
];

const ARUNACHAL_BASE_EXCLUSIONS = [
  'Flights, train tickets, lunches, and personal meals not specified',
  'Bum La Pass & Sangetsar (Madhuri) Lake local Tawang union 4x4 SUV + DC office permit surcharge (strictly mandated locally)',
  'Monastery entry donations, Kaziranga Jeep safari fees, and extra costs from snow/landslide road blocks',
  'Personal expenses, oxygen canisters, and travel insurance',
];

export const ARUNACHAL_CIRCUITS: CircuitPackage[] = [
  {
    id: 'ar-01-dirang-sangti-meadow',
    code: 'AR-01',
    region: 'arunachal',
    regionLabel: 'Arunachal Pradesh',
    duration: '4N/5D',
    nights: 4,
    daysCount: 5,
    title: 'Dirang Valley & Sangti Meadow Escape',
    routeLine: 'GAU → Tezpur/Bhalukpong → Dirang Monastery & Sangti Valley → Bomdila → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '8,200 ft (Bomdila Ridge)',
    permitRequirement:
      'Mandatory Arunachal Inner Line Permit (e-ILP) for all Indian travelers. Share Aadhaar/Voter ID/Passport & photo 5 days prior; we clear it before you fly.',
    image: IMG_TAWANG,
    imageAlt: 'Eastern Himalayan monastery and forested pine ridges in Arunachal Pradesh',
    highlights: [
      'Unrushed West Kameng itinerary without high-altitude AMS strain (max 8,200 ft)',
      'Riverfront sheep meadows, apple/kiwi orchards & Monpa villages in Sangti Valley',
      'Thupsung Dhargye Ling Monastery in Dirang & Bomdila ridge views',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Tezpur → Bhalukpong Foothills',
        driveDuration: '5 – 5.5 hrs · 240 km',
        stops: ['Brahmaputra Highway Drive', 'Tezpur Lunch Stop', 'Bhalukpong e-ILP Checkpost', 'Kameng Riverside Stay'],
        overnight: 'Bhalukpong / Tezpur',
        notes:
          'Arrive at Guwahati before noon for an easy highway drive across Assam’s north bank to the Kameng river foothills.',
      },
      {
        day: 2,
        title: 'Bhalukpong → Tipi Orchidarium → Dirang Valley',
        driveDuration: '5 – 5.5 hrs · 140 km',
        stops: ['Tipi Orchid Research Centre', 'Nag Mandir Hairpins', 'Nichiphula Misty Ridge', 'Dirang Dzong Old Stone Village'],
        overnight: 'Dirang (4,910 ft)',
        notes:
          'Climb gently into West Kameng district alongside lush forested gorges into temperate Dirang valley.',
      },
      {
        day: 3,
        title: 'Sangti Valley Meadows, Monpa Villages & Dirang Monastery',
        driveDuration: '3 – 4 hrs local loop · 45 km',
        stops: ['Thupsung Dhargye Ling (Dirang Monastery)', 'Sangti River Meadow Walk & Sheep Farm', 'Seasonal Kiwi & Apple Orchards', 'Dirang Hot Water Spring'],
        overnight: 'Dirang',
        notes:
          'Slow-paced mountain day in wide, pine-ringed Sangti Valley—home to wintering Black-Necked Cranes and quiet Monpa stone farmhouses.',
      },
      {
        day: 4,
        title: 'Dirang → Bomdila Monastery & Mandala Top Ridge',
        driveDuration: '3.5 – 4 hrs · 75 km',
        stops: ['Mandala Top (108 Stupas at 10,000 ft)', 'Bomdila Upper Gompa Monastery', 'Bomdila Local Tibetan Market'],
        overnight: 'Bomdila (8,200 ft)',
        notes:
          'Detour up to the tranquil 108-stupa ridge of Mandala Top before spending your final mountain night overlooking the Kangto peaks from Bomdila.',
      },
      {
        day: 5,
        title: 'Bomdila → Guwahati Airport (GAU) Departure',
        driveDuration: '7.5 – 8 hrs · 325 km',
        stops: ['Early 6:30 AM Departure', 'Bhalukpong Descent', 'Tezpur Lunch', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Book flights after 6:00 PM from Guwahati—or add an overnight halt in Guwahati for morning departures.',
      },
    ],
    inclusions: ARUNACHAL_BASE_INCLUSIONS,
    exclusions: ARUNACHAL_BASE_EXCLUSIONS,
  },
  {
    id: 'ar-02-tawang-sela-pass',
    code: 'AR-02',
    region: 'arunachal',
    regionLabel: 'Arunachal Pradesh',
    duration: '5N/6D',
    nights: 5,
    daysCount: 6,
    title: 'Tawang Monastery & Sela Pass High-Altitude Run',
    routeLine: 'GAU → Dirang → Sela Pass 13,700 ft & Jaswant Garh → Tawang Monastery → Bomdila → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '13,700 ft (Sela Pass)',
    permitRequirement:
      'Mandatory Arunachal e-ILP required (arranged ahead by our desk). High-clearance hill SUV included for Sela Pass snow/black-ice conditions.',
    image: IMG_SELA,
    imageAlt: 'Snow-dusted Sela Pass mountain highway and glacial lake at 13700 feet in Arunachal Pradesh',
    highlights: [
      'Cross Sela Pass (13,700 ft) & frozen Sela Lake with Jaswant Garh War Memorial stop',
      'Explore 400-year-old Tawang Monastery (India’s largest) & Nuranang (Jang) Waterfall',
      'Acclimatized ascent via Dirang and scenic return break via Bomdila',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Bhalukpong → Dirang Valley',
        driveDuration: '8.5 – 9.5 hrs · 330 km',
        stops: ['Early GAU Morning Pickup (by 8:00 AM)', 'Bhalukpong e-ILP Checkpost', 'Nichiphula Ridge', 'Dirang Check-in'],
        overnight: 'Dirang (4,910 ft)',
        notes:
          'Early arrival into Guwahati lets you push straight to Dirang on Day 1, buying an extra unhurried day in Tawang.',
      },
      {
        day: 2,
        title: 'Dirang → Sela Pass (13,700 ft) → Jaswant Garh → Tawang',
        driveDuration: '6 – 6.5 hrs · 140 km',
        stops: ['Sela Pass Arch & Glacial Lake (13,700 ft)', 'Jaswant Garh 1962 War Memorial', 'Nuranang (Jang) Waterfall', 'Tawang Arrival'],
        overnight: 'Tawang (10,000 ft)',
        notes:
          'Highlight mountain highway day crossing the snow-lined Sela ridge and descending past the roaring 100-metre Nuranang waterfall into Tawang.',
      },
      {
        day: 3,
        title: 'Tawang Monastery, Giant Buddha & War Memorial Sound & Light',
        driveDuration: '4 hrs local loop · 35 km',
        stops: ['Tawang Monastery (Galden Namgey Lhatse)', 'Urgelling Monastery (6th Dalai Lama birthplace)', 'Giant Shakyamuni Buddha Park', 'Tawang War Memorial & Evening Light Show'],
        overnight: 'Tawang',
        notes:
          'Spend the full day soaking in Tawang’s 17th-century monastic heritage, museum manuscripts, and high-ridge valley panoramas.',
      },
      {
        day: 4,
        title: 'Tawang → Sela Tunnel/Pass Return → Bomdila',
        driveDuration: '6.5 – 7 hrs · 180 km',
        stops: ['Morning Tea in Tawang', 'Sela Sector Crossing', 'Dirang Monastery Stop', 'Bomdila Evening'],
        overnight: 'Bomdila (8,200 ft)',
        notes:
          'Retrace the dramatic West Kameng ridge to Bomdila to split your highway descent comfortably.',
      },
      {
        day: 5,
        title: 'Bomdila → Guwahati Transfer',
        driveDuration: '7.5 – 8 hrs · 325 km',
        stops: ['Bomdila Upper Gompa', 'Bhalukpong Plains Exit', 'Guwahati Hotel Check-in'],
        overnight: 'Guwahati',
        notes:
          'Descend to Guwahati by evening for a restful night before your flight home.',
      },
      {
        day: 6,
        title: 'Guwahati → Airport (GAU) Drop',
        driveDuration: '45 mins – 1 hr',
        stops: ['Optional Morning Kamakhya Darshan', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Zero-stress departure transfer from your Guwahati hotel.',
      },
    ],
    inclusions: ARUNACHAL_BASE_INCLUSIONS,
    exclusions: ARUNACHAL_BASE_EXCLUSIONS,
  },
  {
    id: 'ar-03-tawang-bumla-madhuri',
    code: 'AR-03',
    region: 'arunachal',
    regionLabel: 'Arunachal Pradesh',
    duration: '6N/7D',
    nights: 6,
    daysCount: 7,
    title: 'Tawang, Bum La Pass & Madhuri Lake Expedition',
    routeLine: 'GAU → Dirang → Tawang → Bum La Border & Sangetsar Lake → Bomdila → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '15,200 ft (Bum La Indo-China Border)',
    permitRequirement:
      'Arunachal e-ILP (arranged before travel) PLUS Bum La Pass DC Office border permit & local Tawang union SUV filed 1 day prior in Tawang.',
    image: IMG_SELA,
    imageAlt: 'High-altitude snow pass and alpine lake on the road to Tawang in Arunachal Pradesh',
    highlights: [
      'High-altitude frontier drive to Bum La Pass (15,200 ft) at the Indo-China border',
      'Glacial Sangetsar (Madhuri) Lake & PTSO (Pankang Teng Tso) alpine lake loop',
      'Acclimatized stay in Dirang, 3 nights in Tawang & return via Bomdila',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Tezpur / Bhalukpong → Dirang',
        driveDuration: '8.5 – 9 hrs · 330 km',
        stops: ['Morning GAU Pickup', 'Bhalukpong Checkpost', 'Dirang Valley Check-in'],
        overnight: 'Dirang (4,910 ft)',
        notes:
          'Direct climb to temperate Dirang for proper first-night acclimatization before ascending past 13,000 ft.',
      },
      {
        day: 2,
        title: 'Dirang → Sela Pass (13,700 ft) → Nuranang Falls → Tawang',
        driveDuration: '6 – 6.5 hrs · 140 km',
        stops: ['Dirang Monastery', 'Sela Pass & Sela Lake', 'Jaswant Garh War Memorial', 'Nuranang Waterfall'],
        overnight: 'Tawang (10,000 ft)',
        notes:
          'Arrive in Tawang by late afternoon. Our Tawang partner submits your Bum La DC office permit paperwork immediately for Day 4.',
      },
      {
        day: 3,
        title: 'Tawang Monastery, Giant Buddha & Local Monpa Circuit',
        driveDuration: '4 hrs local loop · 35 km',
        stops: ['Tawang Monastery', 'Ani Gompa Nunnery', 'Urgelling Monastery', 'Tawang War Memorial Sound & Light Show'],
        overnight: 'Tawang',
        notes:
          'Full local acclimatization day at 10,000 ft before heading up to 15,200 ft Bum La.',
      },
      {
        day: 4,
        title: 'Bum La Indo-China Border (15,200 ft), PTSO & Sangetsar (Madhuri) Lake',
        driveDuration: '7 – 8 hrs round trip · 110 km (Local Union SUV)',
        stops: ['PTSO Glacial Lake (12,000 ft)', 'Bum La Border Army Post (15,200 ft)', 'Sangetsar (Madhuri) Lake with Sunken Tree Trunks'],
        overnight: 'Tawang',
        notes:
          'Depart by 7:30 AM in a mandatory local Tawang union 4x4 SUV. Dress in thermal layers and carry your original Voter ID/Passport for Army checkpoints.',
      },
      {
        day: 5,
        title: 'Tawang → Sela Pass Return → Bomdila',
        driveDuration: '6.5 – 7 hrs · 180 km',
        stops: ['Sela Ridge Crossing', 'Sangti Valley Detour (optional)', 'Bomdila Monastery'],
        overnight: 'Bomdila',
        notes:
          'Scenic return drive over Sela into Bomdila.',
      },
      {
        day: 6,
        title: 'Bomdila → Guwahati',
        driveDuration: '7.5 – 8 hrs · 325 km',
        stops: ['Bomdila Market', 'Bhalukpong Descent', 'Guwahati Check-in'],
        overnight: 'Guwahati',
        notes:
          'Arrive in Guwahati by evening with time for a traditional Assamese dinner.',
      },
      {
        day: 7,
        title: 'Guwahati → Airport (GAU) Drop',
        driveDuration: '45 mins – 1 hr',
        stops: ['Morning Breakfast', 'GAU Airport Transfer'],
        overnight: 'Departure',
        notes:
          'Smooth final transfer to Guwahati Airport.',
      },
    ],
    inclusions: ARUNACHAL_BASE_INCLUSIONS,
    exclusions: ARUNACHAL_BASE_EXCLUSIONS,
  },
  {
    id: 'ar-04-tawang-kaziranga-combo',
    code: 'AR-04',
    region: 'arunachal',
    regionLabel: 'Arunachal Pradesh',
    duration: '7N/8D',
    nights: 7,
    daysCount: 8,
    title: 'Tawang & Kaziranga Wildlife Combo',
    routeLine: 'GAU → Bhalukpong → Dirang → Tawang & Sela Pass → Bomdila → Kaziranga National Park → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '13,700 ft (Sela Pass) → Kaziranga Grasslands',
    permitRequirement:
      'Arunachal e-ILP pre-arranged for the Tawang leg + Govt. photo ID for Kaziranga National Park safaris (best November to April).',
    image: IMG_TAWANG,
    imageAlt: 'Tawang Monastery perched above Himalayan valleys in Arunachal Pradesh',
    highlights: [
      'Rare contrast: 13,700 ft snow passes in Tawang followed by Assam’s one-horned rhino grasslands',
      'Two full days in Tawang covering Tawang Monastery, Sela Pass & optional Bum La',
      'Kaziranga Jeep Safari across Central/Western Ranges before easy Guwahati return',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Bhalukpong Foothills',
        driveDuration: '5 – 5.5 hrs · 240 km',
        stops: ['Tezpur Lunch', 'Bhalukpong Checkpost', 'Kameng Riverfront Stay'],
        overnight: 'Bhalukpong',
        notes:
          'Comfortable Day 1 pacing—ideal for afternoon flight arrivals into Guwahati.',
      },
      {
        day: 2,
        title: 'Bhalukpong → Dirang Monastery & Sangti Valley',
        driveDuration: '5 – 5.5 hrs · 140 km',
        stops: ['Tipi Orchidarium', 'Dirang Monastery', 'Sangti Valley Meadow Walk'],
        overnight: 'Dirang',
        notes:
          'Acclimatize gently in Dirang valley with a quiet afternoon in Sangti.',
      },
      {
        day: 3,
        title: 'Dirang → Sela Pass (13,700 ft) → Tawang',
        driveDuration: '6 – 6.5 hrs · 140 km',
        stops: ['Sela Pass & Glacial Lake', 'Jaswant Garh Memorial', 'Nuranang Waterfall'],
        overnight: 'Tawang',
        notes:
          'Cross high Sela Pass into Tawang by afternoon.',
      },
      {
        day: 4,
        title: 'Tawang Monastery & Optional Bum La / Madhuri Lake Excursion',
        driveDuration: '4 – 7 hrs local circuit',
        stops: ['Tawang Monastery', 'Giant Buddha & War Memorial', 'Optional Bum La & Sangetsar Lake Local SUV Run'],
        overnight: 'Tawang',
        notes:
          'Choose between a deep monastic heritage day in Tawang or the high-altitude Bum La & Madhuri Lake border circuit.',
      },
      {
        day: 5,
        title: 'Tawang → Sela Return → Bomdila',
        driveDuration: '6.5 – 7 hrs · 180 km',
        stops: ['Sela Ridge', 'Bomdila Upper Gompa Monastery'],
        overnight: 'Bomdila',
        notes:
          'Return descent to Bomdila for overnight rest.',
      },
      {
        day: 6,
        title: 'Bomdila → Tezpur → Kaziranga National Park',
        driveDuration: '6 – 6.5 hrs · 235 km',
        stops: ['Bhalukpong Descent', 'Kalia Bhomora Brahmaputra Bridge', 'Kaziranga Kohora Check-in'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Cross the Brahmaputra straight from the Arunachal foothills into Kaziranga’s tea-estate wildlife lodges.',
      },
      {
        day: 7,
        title: 'Kaziranga National Park Jeep Safaris & Orchid Park',
        driveDuration: 'Two 3-hr forest drives',
        stops: ['Morning Western Range Safari (Rhinos & Elephants)', 'Kaziranga Orchid Park', 'Afternoon Central Range Jeep Safari'],
        overnight: 'Kaziranga (Kohora)',
        notes:
          'Full wildlife day exploring two ranges of Kaziranga National Park.',
      },
      {
        day: 8,
        title: 'Kaziranga → Guwahati Airport (GAU) Departure',
        driveDuration: '4.5 – 5 hrs · 215 km',
        stops: ['Breakfast Check-out', 'Direct GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Book flights after 3:00 PM for a comfortable highway transfer directly to Guwahati Airport.',
      },
    ],
    inclusions: ARUNACHAL_BASE_INCLUSIONS,
    exclusions: ARUNACHAL_BASE_EXCLUSIONS,
  },
  {
    id: 'ar-05-ziro-valley-tawang-frontier',
    code: 'AR-05',
    region: 'arunachal',
    regionLabel: 'Arunachal Pradesh',
    duration: '8N/9D',
    nights: 8,
    daysCount: 9,
    title: 'Ziro Valley Apatani Heritage & Tawang Frontier',
    routeLine: 'GAU → Itanagar → Ziro Valley Pine Hills → Tezpur → Dirang → Tawang → Bomdila → GAU',
    arrivalHub: 'Guwahati Airport (GAU)',
    maxAltitude: '13,700 ft (Sela Pass) & 5,538 ft (Ziro Plateau)',
    permitRequirement:
      'Single multi-district Arunachal e-ILP covering Lower Subansiri (Ziro), West Kameng (Dirang/Bomdila) & Tawang—pre-cleared by our Siliguri desk.',
    image: IMG_TAWANG,
    imageAlt: 'Highland monastery and misty Himalayan ridges in Arunachal Pradesh',
    highlights: [
      'Two nights in pine-ringed Ziro Valley exploring Apatani bamboo villages & wet-rice farms',
      'Cross from Lower Subansiri into West Kameng & Tawang across Sela Pass (13,700 ft)',
      'Grand Arunachal frontier circuit connecting tribal valleys with Tibetan Buddhist highlands',
    ],
    days: [
      {
        day: 1,
        title: 'Guwahati (GAU) → Tezpur / Biswanath → Itanagar Foothills',
        driveDuration: '7.5 – 8 hrs · 325 km',
        stops: ['Morning GAU Pickup', 'Brahmaputra North Bank Highway', 'Banderdewa e-ILP Checkpost'],
        overnight: 'Itanagar / Naharlagun',
        notes:
          'Position cleanly at the gateway to Lower Subansiri for tomorrow’s climb into Ziro.',
      },
      {
        day: 2,
        title: 'Itanagar → Pine Climb to Ziro Valley Plateau',
        driveDuration: '4 hrs · 115 km',
        stops: ['Yazali Ranganadi River Valley', 'Pine Grove Ascent', 'Ziro Valley Homestay Check-in'],
        overnight: 'Ziro Valley (5,538 ft)',
        notes:
          'Arrive by lunch into Ziro’s cool flat bowl surrounded by blue pine hills and terraced paddy fields.',
      },
      {
        day: 3,
        title: 'Ziro Valley — Apatani Heritage Villages, Bamboo Groves & Kiwi Farms',
        driveDuration: '3 – 4 hrs local loop · 35 km',
        stops: ['Hong & Hari Apatani Villages', 'Paddy-cum-Fish Cultivation Fields', 'Kile Pakho Ridge Viewpoint', 'Ziro Kiwi Winery & Pine Forest Walk'],
        overnight: 'Ziro Valley',
        notes:
          'Dedicated cultural day hosted with local Apatani insight—walking ancient timber-and-bamboo settlements far off the tourist rush.',
      },
      {
        day: 4,
        title: 'Ziro Valley → Tezpur Transfer',
        driveDuration: '6 – 6.5 hrs · 255 km',
        stops: ['Morning Ziro Mist', 'Descent via Banderdewa', 'Tezpur Heritage Evening'],
        overnight: 'Tezpur',
        notes:
          'Transit across Assam’s north bank to join the West Kameng highway toward Tawang.',
      },
      {
        day: 5,
        title: 'Tezpur → Bhalukpong → Dirang Valley',
        driveDuration: '5.5 – 6 hrs · 195 km',
        stops: ['Bhalukpong Checkpost', 'Tipi Orchidarium', 'Dirang Monastery & Sangti Valley'],
        overnight: 'Dirang',
        notes:
          'Climb into West Kameng’s apple and pine valleys for high-altitude acclimatization.',
      },
      {
        day: 6,
        title: 'Dirang → Sela Pass (13,700 ft) → Tawang',
        driveDuration: '6 – 6.5 hrs · 140 km',
        stops: ['Sela Pass & Glacial Lake', 'Jaswant Garh War Memorial', 'Nuranang Waterfall'],
        overnight: 'Tawang',
        notes:
          'Cross high Sela Pass into the Monpa highland capital of Tawang.',
      },
      {
        day: 7,
        title: 'Tawang Monastery, War Memorial & Optional Bum La / Madhuri Lake',
        driveDuration: '4 – 7 hrs local loop',
        stops: ['Tawang Monastery', 'Urgelling & Giant Buddha', 'Optional Bum La Border & Sangetsar Lake (local union SUV)'],
        overnight: 'Tawang',
        notes:
          'Full day in Tawang covering monastic landmarks or the high-border Bum La loop.',
      },
      {
        day: 8,
        title: 'Tawang → Sela Return → Bomdila',
        driveDuration: '6.5 – 7 hrs · 180 km',
        stops: ['Sela Pass Return', 'Bomdila Upper Gompa Monastery'],
        overnight: 'Bomdila',
        notes:
          'Final mountain night in Bomdila before descending to the Assam plains.',
      },
      {
        day: 9,
        title: 'Bomdila → Guwahati Airport (GAU) Departure',
        driveDuration: '7.5 – 8 hrs · 325 km',
        stops: ['Early 6:30 AM Start', 'Tezpur Lunch', 'GAU Airport Drop'],
        overnight: 'Departure',
        notes:
          'Book flights after 6:00 PM from Guwahati—or add an overnight halt in Guwahati.',
      },
    ],
    inclusions: ARUNACHAL_BASE_INCLUSIONS,
    exclusions: ARUNACHAL_BASE_EXCLUSIONS,
  },
];
