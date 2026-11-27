export interface TravelerReview {
  id: string;
  travelerName: string;
  city: string;
  circuit: string;
  region: string;
  quote: string;
  highlightNote: string;
}

export interface TrustPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const TRAVELER_REVIEWS: TravelerReview[] = [
  {
    id: 'rev-sengupta',
    travelerName: 'Anirban & Moumita Sengupta',
    city: 'Kolkata',
    circuit: '5N/6D Gangtok, Lachen & Lachung',
    region: 'Sikkim',
    quote:
      'Our train reached NJP twenty minutes early and our driver was already waiting outside the exit gate. In Gangtok, the Alpine Adventures local team cleared our North Sikkim permits the evening before, so we rolled past the Chungthang checkpost without losing an hour in queues. Both stays in Lachen and Lachung had clean rooms, working geysers, and clear morning views of the peaks.',
    highlightNote: 'NJP pickup · Zero Gurudongmar permit wait · Verified mountain stays',
  },
  {
    id: 'rev-subramanian',
    travelerName: 'Karthik Subramanian',
    city: 'Bengaluru',
    circuit: '5N/6D Double-Decker Root Bridge & Jaintia Hills',
    region: 'Meghalaya',
    quote:
      'Picked up on time at Guwahati airport and driven straight into the Khasi Hills by Bah Banshan, a local driver who knew every fog pocket and hairpin turn between Shillong and Sohra. What stood out was honest pricing—no surprise fuel surcharges, no forced handicraft stops, and exact timing advice so we reached Krang Suri before the afternoon crowd.',
    highlightNote: 'Punctual GAU transfer · Local Khasi hill driver · Transparent quote',
  },
  {
    id: 'rev-deshmukh',
    travelerName: 'Sneha & Rohan Deshmukh',
    city: 'Pune',
    circuit: '5N/6D Thimphu, Punakha & Paro',
    region: 'Bhutan',
    quote:
      'Before we even booked flights to Bagdogra, the Alpine Adventures Siliguri desk sent a clear one-page Bhutan SDF and original Voter ID checklist so there was zero confusion for our parents. At the Phuentsholing border gate, the handoff from the Siliguri cab to our Bhutanese guide and coaster took less than fifteen minutes. Everything ran to the clock.',
    highlightNote: 'Pre-trip SDF & Voter ID checklist · Smooth Phuentsholing handoff',
  },
  {
    id: 'rev-nair',
    travelerName: 'Dr. Vikramjit Nair',
    city: 'Delhi NCR',
    circuit: '6N/7D Tawang & Bum La Pass',
    region: 'Arunachal Pradesh',
    quote:
      'Our Arunachal Inner Line Permits landed on WhatsApp four days before we flew into Guwahati. Crossing Sela Pass in fresh black ice and snow felt completely steady in the high-clearance SUV arranged through their Tezpur-Tawang partner network. Their trip desk checked in on WhatsApp every evening after we reached our hotel.',
    highlightNote: 'Pre-arranged Arunachal ILP · Sturdy SUV on Sela snow · Evening check-ins',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: '01.',
    title: 'Siliguri Gateway Desk',
    summary:
      'Direct ground coordination from the natural transit hinge of the Eastern Himalayas—handling arrivals across Bagdogra (IXB), NJP, Guwahati (GAU), and the Phuentsholing border gate.',
    detail: 'Single point of accountability from flight landing to return drop.',
  },
  {
    number: '02.',
    title: 'Vetted 4-Region Partner Network',
    summary:
      'We operate through long-standing local state partners rather than out-of-state fleets. That means locally registered mountain vehicles, seasoned hill drivers, inspected stays, and zero interstate taxi friction.',
    detail: 'Permits, SDF, e-ILP & border handoffs cleared ahead of arrival.',
  },
  {
    number: '03.',
    title: 'Direct WhatsApp Trip Planning',
    summary:
      'Plan directly with our Siliguri operations desk—no call-center scripts, no inflated aggregator markups, and realistic driving-hour schedules tailored to your group’s pace.',
    detail: 'Day-by-day written quotes shared directly on +91 9832188491.',
  },
];
