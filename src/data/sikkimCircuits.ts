import { CircuitPackage } from '../utils/tripPlanner';

const IMG_GURUDONGMAR = '/src/assets/images/sikkim_gurudongmar_lake_1795767042050.jpg';
const IMG_YUMTHANG = '/src/assets/images/sikkim_yumthang_valley_1795767043982.jpg';
const IMG_HERO_RIDGE = '/src/assets/images/hero_eastern_himalayas_1795767043243.jpg';

const SIKKIM_BASE_INCLUSIONS = [
  'Private pickup & drop from Bagdogra (IXB) or NJP via vetted local hill partner vehicles',
  'Handpicked mountain-view stays with daily breakfast (MAP dinner included in North Sikkim stays)',
  'Sikkim-registered high-altitude SUVs for Tsomgo, Lachen & Lachung sectors',
  'End-to-end Protected Area Permit (PAP) paperwork filed ahead of departure by our Gangtok partner desk',
  'All toll taxes, parking fees, hill driver allowances & Siliguri desk WhatsApp support',
];

const SIKKIM_BASE_EXCLUSIONS = [
  'Airfare, train tickets, and personal travel insurance',
  'Nathula Pass supplementary permit & vehicle quota fee (subject to Indian Army clearance & weather)',
  'Lunches, monastery entry tickets, ropeway rides, and yak/pony charges',
  'Extra vehicle or stay charges arising from highway landslides, snow blocks, or road closures',
];

export const SIKKIM_CIRCUITS: CircuitPackage[] = [
  {
    id: 'sk-01-gangtok-tsomgo',
    code: 'SK-01',
    region: 'sikkim',
    regionLabel: 'Sikkim',
    duration: '3N/4D',
    nights: 3,
    daysCount: 4,
    title: 'Gangtok & Tsomgo Lake Express',
    routeLine: 'IXB/NJP → Gangtok → Tsomgo Lake & Baba Mandir → MG Marg → IXB/NJP',
    arrivalHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
    maxAltitude: '12,313 ft (Tsomgo Lake)',
    permitRequirement:
      'East Sikkim PAP required for Tsomgo Lake & Baba Mandir. Carry original Voter ID, Passport, or Driving Licence (no Aadhaar) + 2 passport photos.',
    image: IMG_GURUDONGMAR,
    imageAlt: 'High-altitude glacial lake surrounded by snow-dusted Sikkim peaks and prayer flags',
    highlights: [
      'Morning glacial excursion to Tsomgo Lake & Baba Harbhajan Singh Mandir',
      'Curated Gangtok ridge circuit: Rumtek Monastery, Tashi Viewpoint & Bakthang Falls',
      'Evening pedestrian strolls along MG Marg with vetted central stay',
    ],
    days: [
      {
        day: 1,
        title: 'Arrival at IXB / NJP → Climb to Gangtok via Teesta Valley',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Sevoke Coronation Bridge', 'Teesta Riverbank Chai Halt', 'Rangpo Border Entry', 'MG Marg Evening Walk'],
        overnight: 'Gangtok',
        notes:
          'Meet your Siliguri partner driver outside Bagdogra or NJP. Follow NH-10 beside the emerald Teesta gorge before ascending to Gangtok. Hand over ID documents at check-in so our local team processes your Tsomgo permit overnight.',
      },
      {
        day: 2,
        title: 'Tsomgo (Changu) Glacial Lake & New Baba Mandir Excursion',
        driveDuration: '5 – 6 hrs round trip · 108 km',
        stops: ['Kyongnosla Alpine Sanctuary Drive', 'Tsomgo Glacial Lake (12,313 ft)', 'New Baba Harbhajan Singh Mandir', 'Optional Nathula Pass (Wed–Sun, subject to clearance)'],
        overnight: 'Gangtok',
        notes:
          'Start by 7:30 AM in a Sikkim-registered mountain SUV to beat mid-day valley clouds along Jawaharlal Nehru Road. Return to Gangtok by late afternoon with free time at Lal Bazar or MG Marg.',
      },
      {
        day: 3,
        title: 'Gangtok Monasteries, Ridge Viewpoints & Handicraft Circuit',
        driveDuration: '5 hrs local loop · 45 km',
        stops: ['Tashi Viewpoint (Kanchenjunga dawn view)', 'Ganesh Tok & Hanuman Tok', 'Do Drul Chorten Stupa & Namgyal Institute of Tibetology', 'Directorate of Handicrafts & Handloom'],
        overnight: 'Gangtok',
        notes:
          'Unrushed local loop covering East Sikkim’s monastic heritage and viewpoint ridges. Optional Gangtok Ropeway ride over the tiered hillside before a quiet final evening in town.',
      },
      {
        day: 4,
        title: 'Gangtok → Bagdogra Airport (IXB) / NJP Departure',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Morning Breakfast Check-out', 'Teesta Valley Descent', 'Bagdogra / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Buffer at least 6.5 hours before your flight or train departure from Gangtok to account for mountain traffic along NH-10.',
      },
    ],
    inclusions: SIKKIM_BASE_INCLUSIONS,
    exclusions: SIKKIM_BASE_EXCLUSIONS,
  },
  {
    id: 'sk-02-north-sikkim-lachen',
    code: 'SK-02',
    region: 'sikkim',
    regionLabel: 'Sikkim',
    duration: '4N/5D',
    nights: 4,
    daysCount: 5,
    title: 'North Sikkim Lachen & Gurudongmar Trail',
    routeLine: 'IXB/NJP → Gangtok → Lachen → Gurudongmar Lake → Gangtok → IXB/NJP',
    arrivalHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
    maxAltitude: '17,800 ft (Gurudongmar Lake)',
    permitRequirement:
      'North Sikkim Restricted Area Permit required. Original Voter ID / Passport / Driving Licence + 2 passport photos mandatory; children under 5 years are not permitted past Thangu checkpost.',
    image: IMG_YUMTHANG,
    imageAlt: 'Misty alpine valley and glacial river winding through North Sikkim pine ridges',
    highlights: [
      'Early dawn summit drive to Gurudongmar Lake at 17,800 ft on the Tibetan plateau edge',
      'Scenic waterfall corridor via Seven Sisters, Naga Falls & Chungthang confluence',
      'Dedicated Sikkim-registered mountain SUV with seasoned North Sikkim driver',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Gangtok Arrival & North Permit Filing',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Teesta Gorge Highway', 'Rangpo Checkpost', 'Gangtok Hotel Check-in'],
        overnight: 'Gangtok',
        notes:
          'Arrive in Gangtok by afternoon. Our Gangtok coordinator collects your IDs immediately to clear your North Sikkim permits for next morning’s Vajra stand departure.',
      },
      {
        day: 2,
        title: 'Gangtok → Chungthang → Lachen Mountain Hamlet',
        driveDuration: '6 – 7 hrs · 115 km',
        stops: ['Seven Sisters Waterfall', 'Naga Falls', 'Mangan Lunch Halt', 'Chungthang Confluence (Lachen & Lachung Chu)'],
        overnight: 'Lachen (8,838 ft)',
        notes:
          'Depart Gangtok by 9:30 AM after permit stamp. Travel north through cardamom slopes and steep granite gorges into the quiet timber-house village of Lachen. Hot dinner served at your vetted local lodge; turn in early for the dawn push.',
      },
      {
        day: 3,
        title: 'Lachen → Thangu → Gurudongmar Lake → Return to Gangtok',
        driveDuration: '9 – 10 hrs total · 235 km',
        stops: ['Thangu Valley Tea Stop (13,000 ft)', 'Chopta Valley Cold Desert', 'Gurudongmar Glacial Lake (17,800 ft)', 'Lachen Lunch & Descent to Gangtok'],
        overnight: 'Gangtok',
        notes:
          'Leave Lachen at 5:00 AM to reach Gurudongmar before high-altitude winds pick up. Spend 45–60 minutes lakeside (pace yourself in thin air), return to Lachen for hot lunch, and descend back to Gangtok by evening.',
      },
      {
        day: 4,
        title: 'Gangtok Recovery Morning & Local Ridge Sightseeing',
        driveDuration: '4 hrs local loop · 35 km',
        stops: ['Bakthang Waterfall', 'Enchey Monastery', 'Flower Exhibition Centre', 'MG Marg Shopping & Cafes'],
        overnight: 'Gangtok',
        notes:
          'Built-in buffer day after high-altitude North Sikkim travel—sleep in, recover from the long mountain drive, and tour Gangtok’s monasteries and bakeries at your own pace.',
      },
      {
        day: 5,
        title: 'Gangtok → Bagdogra (IXB) / NJP Drop',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Teesta River Drive', 'Sevoke Plains Descent', 'IXB / NJP Drop-off'],
        overnight: 'Departure',
        notes:
          'Timely departure from Gangtok coordinated with your flight or train schedule.',
      },
    ],
    inclusions: SIKKIM_BASE_INCLUSIONS,
    exclusions: SIKKIM_BASE_EXCLUSIONS,
  },
  {
    id: 'sk-03-gangtok-lachen-lachung',
    code: 'SK-03',
    region: 'sikkim',
    regionLabel: 'Sikkim',
    duration: '5N/6D',
    nights: 5,
    daysCount: 6,
    title: 'Gangtok, Lachen & Lachung Yumthang Valley',
    routeLine: 'IXB/NJP → Gangtok → Lachen → Gurudongmar → Lachung → Yumthang Valley → Gangtok → IXB/NJP',
    arrivalHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
    maxAltitude: '17,800 ft (Gurudongmar) & 15,300 ft (Zero Point)',
    permitRequirement:
      'Combined North Sikkim PAP for both Lachen and Lachung valleys. Original Voter ID / Passport / Driving Licence + 4 passport photos per traveler.',
    image: IMG_GURUDONGMAR,
    imageAlt: 'Turquoise Gurudongmar Lake in North Sikkim flanked by snow peaks',
    highlights: [
      'Complete twin-valley North Sikkim loop covering Gurudongmar Lake & Yumthang Valley',
      'Optional snowline drive to Yumesamdong (Zero Point) & Katao viewpoint',
      'Seamless stay handoffs between Gangtok, Lachen & Lachung with all meals in the north',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Gangtok Transfer & Permit Check',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Sevoke Highway', 'Rangpo Welcome Gate', 'Gangtok Check-in & Permit Paperwork'],
        overnight: 'Gangtok',
        notes:
          'Arrive in Gangtok and hand over required IDs and photos for both Lachen and Lachung permits so you leave seamlessly the next morning.',
      },
      {
        day: 2,
        title: 'Gangtok → Lachen via Waterfall Corridor',
        driveDuration: '6 – 7 hrs · 115 km',
        stops: ['Tashi Viewpoint', 'Seven Sisters Falls', 'Naga Falls', 'Chungthang Confluence'],
        overnight: 'Lachen (8,838 ft)',
        notes:
          'Ascend deep into Mangan district into Lachen. Pack light in a soft duffel for the 2-night North Sikkim leg and leave heavy suitcases safely at your Gangtok hotel cloakroom.',
      },
      {
        day: 3,
        title: 'Gurudongmar Lake Dawn Run → Transfer to Lachung',
        driveDuration: '8.5 – 9.5 hrs · 180 km',
        stops: ['Thangu Village', 'Gurudongmar Lake (17,800 ft)', 'Lachen Lunch', 'Bhim Nala Waterfall en route to Lachung'],
        overnight: 'Lachung (8,610 ft)',
        notes:
          'Early 5:00 AM start to Gurudongmar Lake under crisp morning skies. After hot lunch back in Lachen, cross Chungthang and climb up the eastern valley to riverside Lachung by dusk.',
      },
      {
        day: 4,
        title: 'Yumthang Valley (Valley of Flowers) & Zero Point → Gangtok',
        driveDuration: '7.5 – 8.5 hrs · 165 km',
        stops: ['Shingba Rhododendron Sanctuary', 'Yumthang Glacial Valley (11,800 ft)', 'Optional Yumesamdong Zero Point (15,300 ft)', 'Descent to Gangtok'],
        overnight: 'Gangtok',
        notes:
          'Morning excursion up the Lachung Chu into Yumthang meadows (rhododendrons bloom April–May; fresh snow Nov–March). Optional add-on up to Zero Point before lunch in Lachung and return to Gangtok.',
      },
      {
        day: 5,
        title: 'East Sikkim Tsomgo Lake & Baba Mandir Excursion',
        driveDuration: '5 – 6 hrs round trip · 108 km',
        stops: ['Tsomgo Lake (12,313 ft)', 'Baba Harbhajan Singh Mandir', 'MG Marg Evening'],
        overnight: 'Gangtok',
        notes:
          'After completing North Sikkim, cap off the trip with East Sikkim’s alpine Tsomgo Lake or swap for a relaxed Gangtok monastery and cafe day.',
      },
      {
        day: 6,
        title: 'Gangtok → Bagdogra (IXB) / NJP Departure',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Morning Breakfast', 'NH-10 Teesta Descent', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Direct return drop to Bagdogra Airport or NJP station timed to your departure.',
      },
    ],
    inclusions: SIKKIM_BASE_INCLUSIONS,
    exclusions: [
      ...SIKKIM_BASE_EXCLUSIONS,
      'Optional Zero Point (Yumesamdong) / Katao local union SUV surcharge payable directly in Lachung',
    ],
  },
  {
    id: 'sk-04-east-west-sikkim',
    code: 'SK-04',
    region: 'sikkim',
    regionLabel: 'Sikkim',
    duration: '6N/7D',
    nights: 6,
    daysCount: 7,
    title: 'East & West Sikkim: Gangtok, Ravangla & Pelling',
    routeLine: 'IXB/NJP → Gangtok → Tsomgo → Ravangla Buddha Park → Pelling Skywalk & Pemayangtse → IXB/NJP',
    arrivalHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
    maxAltitude: '12,313 ft (Tsomgo) & 7,200 ft (Pelling)',
    permitRequirement:
      'East Sikkim PAP only for Tsomgo Lake day. South & West Sikkim (Namchi, Ravangla, Pelling) require no special permit for Indian citizens.',
    image: IMG_HERO_RIDGE,
    imageAlt: 'Snow-capped Kanchenjunga range rising above forested Sikkim ridges at morning light',
    highlights: [
      'Unobstructed sunrise views of the Kanchenjunga massif from Pelling’s upper ridge',
      'South Sikkim cultural corridor: Ravangla Buddha Park & Temi Tea Estate',
      'Pelling Skywalk, 17th-century Pemayangtse Monastery & Rabdentse Ruins',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Gangtok Arrival',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Teesta Valley Drive', 'Rangpo Border', 'Gangtok Check-in'],
        overnight: 'Gangtok',
        notes:
          'Smooth pickup from Bagdogra or NJP and hillside transfer to Gangtok. Ideal family-friendly pace without extreme high-altitude nights.',
      },
      {
        day: 2,
        title: 'Tsomgo Lake & Baba Mandir Full-Day Excursion',
        driveDuration: '5 – 6 hrs · 108 km',
        stops: ['Tsomgo Lake', 'Baba Harbhajan Singh Mandir', 'Optional Nathula Pass'],
        overnight: 'Gangtok',
        notes:
          'Morning high-altitude excursion along the old Silk Route spur with pre-arranged East Sikkim permits.',
      },
      {
        day: 3,
        title: 'Gangtok → Temi Tea Garden → Ravangla Buddha Park → Pelling',
        driveDuration: '6 – 6.5 hrs · 135 km',
        stops: ['Temi Tea Estate Slopes', 'Tathagata Tsal (Ravangla Buddha Park)', 'Legship Suspension Crossing', 'Upper Pelling Check-in'],
        overnight: 'Pelling',
        notes:
          'Cross from East to South and West Sikkim along quiet hillside roads, stopping at Sikkim’s sole organic tea estate and the 130-foot bronze Buddha statue at Ravangla.',
      },
      {
        day: 4,
        title: 'Pelling Heritage Ridge, Skywalk & Sacred Khecheopalri Lake',
        driveDuration: '5 – 6 hrs local loop · 70 km',
        stops: ['Pemayangtse Monastery', 'Rabdentse Royal Ruins Forest Walk', 'Chenrezig Glass Skywalk', 'Khecheopalri Wishing Lake & Rimbi Falls'],
        overnight: 'Pelling',
        notes:
          'Wake early for direct Kanchenjunga sunrise views right from Upper Pelling before covering West Sikkim’s monasteries, ancient capital ruins, and forested glacial lake.',
      },
      {
        day: 5,
        title: 'Singshore Bridge, Dentam Valley & Kanchenjunga Falls',
        driveDuration: '4.5 – 5 hrs · 65 km',
        stops: ['Kanchenjunga Waterfalls', 'Singshore Suspension Bridge', 'Dentam Alpine Cheese Factory', 'Pelling Sunset Ridge'],
        overnight: 'Pelling',
        notes:
          'Unhurried West Sikkim valley loop across one of Asia’s highest suspension bridges with panoramic western ridge views.',
      },
      {
        day: 6,
        title: 'Pelling → Namchi Char Dham & Samdruptse → Ravangla / Jorethang Stay',
        driveDuration: '4 – 4.5 hrs · 80 km',
        stops: ['Namchi Siddhesvara Dham', 'Samdruptse Guru Padmasambhava Statue', 'Quiet South Sikkim Retreat'],
        overnight: 'Namchi / Ravangla',
        notes:
          'Break the return journey in South Sikkim so your final airport transfer is relaxed and free of rush.',
      },
      {
        day: 7,
        title: 'South Sikkim → Bagdogra (IXB) / NJP Departure',
        driveDuration: '3.5 – 4 hrs · 105 km',
        stops: ['Melli River Bridge', 'Sevoke Forest Road', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Shorter final descent via Melli and Teesta Bazar straight to Bagdogra Airport or NJP.',
      },
    ],
    inclusions: SIKKIM_BASE_INCLUSIONS,
    exclusions: SIKKIM_BASE_EXCLUSIONS,
  },
  {
    id: 'sk-05-grand-sikkim-darjeeling',
    code: 'SK-05',
    region: 'sikkim',
    regionLabel: 'Sikkim',
    duration: '7N/8D',
    nights: 7,
    daysCount: 8,
    title: 'Grand Sikkim & Darjeeling Ridge Circuit',
    routeLine: 'IXB/NJP → Gangtok → Lachung & Yumthang → Pelling → Darjeeling Tiger Hill & Tea Estates → IXB/NJP',
    arrivalHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
    maxAltitude: '11,800 ft (Yumthang) & 8,482 ft (Tiger Hill)',
    permitRequirement:
      'North Sikkim PAP required for Lachung & Yumthang Valley (original Voter ID / Passport / DL + 2 photos). No permits required for Pelling or Darjeeling.',
    image: IMG_YUMTHANG,
    imageAlt: 'Alpine Sikkim river valley and forested mountain ridges leading toward snow peaks',
    highlights: [
      'Complete Eastern Himalayan sweep linking Gangtok, Lachung, Pelling & Darjeeling',
      'Yumthang Valley pine meadows paired with Pelling’s Kanchenjunga viewpoints',
      'Darjeeling Tiger Hill sunrise, Batasia Loop, Ghoom Monastery & heritage tea estates',
    ],
    days: [
      {
        day: 1,
        title: 'IXB / NJP → Gangtok Arrival & Permit Handover',
        driveDuration: '4.5 – 5 hrs · 125 km',
        stops: ['Teesta Valley Drive', 'Rangpo Entry', 'Gangtok Check-in'],
        overnight: 'Gangtok',
        notes:
          'Arrival transfer from Bagdogra or NJP to Gangtok; submit ID copies for your Lachung & Yumthang permit.',
      },
      {
        day: 2,
        title: 'Gangtok → Lachung Riverside Valley',
        driveDuration: '6 – 6.5 hrs · 118 km',
        stops: ['Seven Sisters Waterfall', 'Naga Falls', 'Chungthang', 'Bhim Nala Falls'],
        overnight: 'Lachung (8,610 ft)',
        notes:
          'Drive north into the pine-draped Lachung valley with mountain meals included at your vetted stay.',
      },
      {
        day: 3,
        title: 'Yumthang Valley Excursion → Return to Gangtok',
        driveDuration: '7.5 – 8 hrs · 165 km',
        stops: ['Shingba Rhododendron Sanctuary', 'Yumthang Valley (11,800 ft)', 'Optional Zero Point', 'Gangtok Evening Return'],
        overnight: 'Gangtok',
        notes:
          'Morning alpine valley outing along the snow-fed Lachung river before lunch and return to Gangtok.',
      },
      {
        day: 4,
        title: 'Gangtok → Ravangla Buddha Park → Pelling',
        driveDuration: '6 hrs · 135 km',
        stops: ['Temi Tea Slopes', 'Ravangla Buddha Park', 'Upper Pelling Arrival'],
        overnight: 'Pelling',
        notes:
          'Cross into West Sikkim via Ravangla for clear western-flank mountain panoramas.',
      },
      {
        day: 5,
        title: 'Pelling Monasteries, Skywalk & Khecheopalri Lake',
        driveDuration: '5 hrs local loop · 65 km',
        stops: ['Pemayangtse Monastery', 'Rabdentse Ruins', 'Chenrezig Skywalk', 'Khecheopalri Lake & Rimbi Falls'],
        overnight: 'Pelling',
        notes:
          'Full sightseeing loop around Pelling’s historic monasteries, skywalk, and sacred forested lake.',
      },
      {
        day: 6,
        title: 'Pelling → Jorethang → Darjeeling Ridge Transfer',
        driveDuration: '4 – 4.5 hrs · 75 km',
        stops: ['Legship & Jorethang', 'Singla River Crossing', 'Darjeeling Mall Road (Chowrasta)'],
        overnight: 'Darjeeling',
        notes:
          'Cross from West Sikkim into Darjeeling hills via Singla Bazaar and winding tea garden hairpins. Evening stroll at Chowrasta and Glenary’s.',
      },
      {
        day: 7,
        title: 'Tiger Hill Sunrise, Ghoom Monastery & Darjeeling Tea Trail',
        driveDuration: '5 – 6 hrs local loop · 45 km',
        stops: ['Tiger Hill Dawn View (4:00 AM start)', 'Batasia Loop & Ghoom Monastery', 'Himalayan Mountaineering Institute & Padmaja Naidu Zoo', 'Happy Valley Tea Estate & Peace Pagoda'],
        overnight: 'Darjeeling',
        notes:
          'Classic Darjeeling circuit paced cleanly so you catch dawn over Kanchenjunga and still enjoy an afternoon tea tasting.',
      },
      {
        day: 8,
        title: 'Darjeeling → Mirik Lake Route → Bagdogra (IXB) / NJP Drop',
        driveDuration: '3.5 – 4 hrs · 75 km',
        stops: ['Gopaldhara Tea Viewpoint', 'Simana Viewpoint', 'Mirik Lake Halt', 'IXB / NJP Drop'],
        overnight: 'Departure',
        notes:
          'Scenic return descent through pine forests and Mirik tea valleys straight to Bagdogra or NJP.',
      },
    ],
    inclusions: SIKKIM_BASE_INCLUSIONS,
    exclusions: [
      ...SIKKIM_BASE_EXCLUSIONS,
      'Darjeeling Himalayan Railway (Toy Train) joyride tickets & Zero Point optional cab surcharge',
    ],
  },
];
