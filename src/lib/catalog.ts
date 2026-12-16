export type Currency = 'INR' | 'USD';

export type WorkCategory =
  | 'weddings'
  | 'vessels'
  | 'originals'
  | 'cases'
  | 'henna';

export type WorkAvailability =
  | 'commission_open'
  | 'available'
  | 'limited_edition'
  | 'private_collection';

export interface StudioWork {
  id: string;
  slug: string;
  editionCode: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  flagship: boolean;
  flagshipLabel?: string;
  availability: WorkAvailability;
  medium: string;
  dimensions: string;
  leadTime: string;
  year: number;
  priceInr: number;
  priceUsd: number;
  image: string;
  alt: string;
  summary: string;
  deliverables: string[];
  clientContext: string;
}

export interface WorkshopSession {
  id: string;
  city: string;
  region: string;
  title: string;
  format: 'Paint Date · 90 Min' | 'Studio Intensive · 1 Day' | 'Art Retreat · 4 Days';
  dateLabel: string;
  venue: string;
  seatsTotal: number;
  seatsLeft: number;
  priceInr: number;
  priceUsd: number;
  status: 'open' | 'filling_fast' | 'waitlist';
  focus: string;
}

export interface CollaborationCase {
  id: string;
  partner: string;
  scope: string;
  duration: string;
  summary: string;
  outcomes: string[];
}

export const CATEGORY_LABELS: Record<WorkCategory, string> = {
  weddings: 'Bridal & Weddings',
  vessels: 'Heirloom Glass Vessels',
  originals: 'Collector Originals',
  cases: 'Resin Keepsake Cases',
  henna: 'Botanical Henna'
};

export const AVAILABILITY_LABELS: Record<WorkAvailability, string> = {
  commission_open: 'Commission Open',
  available: 'Original Available',
  limited_edition: 'Limited Edition',
  private_collection: 'Private Collection · Commission Similar'
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function studioAsset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const STUDIO_HERO = {
  image: studioAsset('/studio/hero-one-stroke.jpg'),
  alt: 'Original one-stroke gouache botanical painting of roses, marigolds, and foliage on cotton paper with ceramic pigment dishes and chisel brush'
};

export const STUDIO_PROCESS_IMAGE = {
  image: studioAsset('/studio/studio-artist-hands.jpg'),
  alt: 'Artist hand pulling a double-loaded flat brush in a single fluid one-stroke petal across cold-pressed cotton paper'
};

export const WORKSHOP_HERO_IMAGE = {
  image: studioAsset('/studio/workshop-atelier-table.jpg'),
  alt: 'Sunlit workshop studio table prepared with cold-pressed cotton paper, gouache ceramic palettes, and flat brushes'
};

export const STUDIO_WORKS: StudioWork[] = [
  {
    id: 'fw-01',
    slug: 'kohbar-botanical-wedding-suite',
    editionCode: 'FLG-01',
    title: 'Kohbar & Botanical Wedding Suite',
    subtitle: 'Bespoke bridal stationery, ceremony crests & live reception canvas',
    category: 'weddings',
    flagship: true,
    flagshipLabel: 'Flagship Order · Bridal',
    availability: 'commission_open',
    medium: 'Opaque gouache & gold leaf on 300gsm deckle-edge cotton rag',
    dimensions: 'Suite A5–A4 · Live Canvas 24 × 36 in',
    leadTime: '6–10 weeks',
    year: 2026,
    priceInr: 45000,
    priceUsd: 590,
    image: studioAsset('/studio/flagship-wedding-suite.jpg'),
    alt: 'Hand-painted Indian wedding stationery suite with modern Kohbar florals and lotus crest on cotton rag paper',
    summary:
      'Designed around your ceremony palette and regional heritage—from Maithil Kohbar symbolism to modern Mughal-botanical crests—hand-painted as master originals for print suites or live-painted during the celebration.',
    deliverables: [
      'Custom hand-painted botanical monogram & invitation master',
      'Print-ready archival scans + physical keepsake originals',
      'Optional live wedding painting session on site'
    ],
    clientContext: 'Booked minimum 8 weeks ahead of celebration dates across India & destination venues.'
  },
  {
    id: 'fw-02',
    slug: 'heirloom-botanical-glass-vessels',
    editionCode: 'FLG-02',
    title: 'Heirloom Painted Glass Vessels',
    subtitle: 'Reclaimed apothecary & table bottles in sealed matte botanicals',
    category: 'vessels',
    flagship: true,
    flagshipLabel: 'Flagship Order · Bespoke Table',
    availability: 'commission_open',
    medium: 'Primed archival acrylic & one-stroke gouache, satin UV seal',
    dimensions: 'Set of 2 · 28 cm & 32 cm tall',
    leadTime: '3–4 weeks',
    year: 2026,
    priceInr: 12500,
    priceUsd: 165,
    image: studioAsset('/studio/flagship-glass-vessels.jpg'),
    alt: 'Two tall glass apothecary bottles hand-painted with wild strawberries, lemon blossoms, and botanical vines',
    summary:
      'Commissioned individually or in wedding-table runs. Each reclaimed glass vessel is primed by hand and painted in crisp one-stroke berry, citrus, or wildflower motifs before receiving a durable satin protective coat.',
    deliverables: [
      'Pair or table-set sizing tailored to dining or gifting',
      'Custom botanical palette (citrus, berry, rose, or indigo flora)',
      'Protective archival box for pan-India & international shipping'
    ],
    clientContext: 'Popular for milestone housewarmings, hospitality table settings, and intimate wedding favours.'
  },
  {
    id: 'fw-03',
    slug: 'coastal-karst-lotus-study',
    editionCode: 'FLG-03',
    title: 'Karst & Lotus Study (Ha Long Series)',
    subtitle: 'Collector original on heavy cold-pressed cotton paper',
    category: 'originals',
    flagship: true,
    flagshipLabel: 'Flagship Original · Collector',
    availability: 'available',
    medium: 'Matte artist gouache on 400gsm archival cotton',
    dimensions: '16 × 20 in (framed gallery float)',
    leadTime: 'Ships in 5 days',
    year: 2026,
    priceInr: 28000,
    priceUsd: 360,
    image: studioAsset('/studio/flagship-coastal-study.jpg'),
    alt: 'Framed original gouache painting of emerald coastal karst cliffs and blooming lotus flowers on a limestone gallery ledge',
    summary:
      'Born out of travel sketchbook studies between Hue and Ha Long Bay, combining atmospheric emerald cliffs with foreground one-stroke lotus blooms. Signed on verso with certificate of authenticity.',
    deliverables: [
      'Signed original painting on 400gsm cotton rag',
      'Certificate of authenticity & archival care notes',
      'Optional museum-grade teak or ash float frame'
    ],
    clientContext: 'Single available original; custom large-scale landscape botanical commissions open.'
  },
  {
    id: 'sw-04',
    slug: 'resin-sealed-floral-cases',
    editionCode: 'STD-04',
    title: 'Resin-Sealed Floral Keepsake Cases',
    subtitle: 'Made-to-order one-stroke gouache phone covers',
    category: 'cases',
    flagship: false,
    availability: 'limited_edition',
    medium: 'Gouache on crystal-clear case sealed under optical UV resin',
    dimensions: 'iPhone 14 / 15 / 16 / 17 Pro & Pro Max',
    leadTime: '2–3 weeks',
    year: 2026,
    priceInr: 4200,
    priceUsd: 58,
    image: studioAsset('/studio/flagship-iphone-cases.jpg'),
    alt: 'Three clear phone cases hand-painted with one-stroke wildflowers, hibiscus, and emerald foliage sealed in resin',
    summary:
      'Each batch is strictly capped per month. Painted directly with double-loaded brushes and cured beneath a glass-clear resin dome so petals stay vivid through daily carry.',
    deliverables: [
      'Model-matched shock-absorbent clear bumper case',
      'Choice of wildflower meadow, hibiscus, or indigo palette',
      'Hand-numbered edition card from Pune studio'
    ],
    clientContext: 'Monthly studio batch drops — custom colourways accepted in batches of 10 slots.'
  },
  {
    id: 'sw-05',
    slug: 'maithil-botanical-bridal-henna',
    editionCode: 'STD-05',
    title: 'Botanical & Maithil Bridal Henna',
    subtitle: 'Organic studio-mixed mehndi with one-stroke floral geometry',
    category: 'henna',
    flagship: false,
    availability: 'commission_open',
    medium: 'Triple-sifted Rajasthani henna & essential lavender-eucalyptus oil',
    dimensions: 'Bridal hands & feet · Single weekend slot',
    leadTime: 'Book 6+ weeks ahead',
    year: 2026,
    priceInr: 22000,
    priceUsd: 290,
    image: studioAsset('/studio/flagship-henna-botanical.jpg'),
    alt: 'Close-up of delicate botanical bridal henna vines and floral motifs holding a hand-painted keepsake card',
    summary:
      'Translating the lightness of one-stroke brush petals into skin art—airy spacing, botanical symmetry, and Maithil storytelling motifs with deeply conditioned organic paste.',
    deliverables: [
      'Private bridal consultation & custom motif sketch',
      'Fresh studio-mixed organic henna cones',
      'Optional matching hand-painted bridal keepsake card'
    ],
    clientContext: 'Limited to one bridal booking per weekend across Pune, Hyderabad, and destination weddings.'
  },
  {
    id: 'sw-06',
    slug: 'peony-marigold-studio-original',
    editionCode: 'STD-06',
    title: 'Peony & Marigold Study No. 14',
    subtitle: 'Signature one-stroke botanical study on deckle-edge cotton',
    category: 'originals',
    flagship: false,
    availability: 'private_collection',
    medium: 'Double-loaded matte gouache on 300gsm handmade cotton',
    dimensions: '11 × 14 in',
    leadTime: '3 weeks for similar commission',
    year: 2025,
    priceInr: 16500,
    priceUsd: 215,
    image: studioAsset('/studio/hero-one-stroke.jpg'),
    alt: 'Overhead botanical gouache painting of coral roses, marigolds, and emerald leaves on deckle-edge paper',
    summary:
      'A pure single-pull study celebrating two colours blending on the bristle in real time—crimson into blush, saffron into deep ochre, laid down in under ten minutes without underdrawing.',
    deliverables: [
      'Custom colourway commission on 11×14 or 16×20 cotton rag',
      'Signed & dated studio seal',
      'Flat-packed archival portfolio shipment'
    ],
    clientContext: 'Original in private collection; similar custom palette commissions open.'
  }
];

export const WORKSHOP_SESSIONS: WorkshopSession[] = [
  {
    id: 'ws-pune-jan',
    city: 'Pune',
    region: 'Home Studio · Koregaon Park',
    title: 'One-Stroke Florals & Color Mixing',
    format: 'Paint Date · 90 Min',
    dateLabel: 'Sat, Jan 16 · 11:00 AM',
    venue: 'The Sunlit Conservatory, Pune',
    seatsTotal: 14,
    seatsLeft: 4,
    priceInr: 2400,
    priceUsd: 32,
    status: 'filling_fast',
    focus: 'Double-loading a flat shader brush, rose & marigold pulls, and gouache water control. All materials provided.'
  },
  {
    id: 'ws-hyd-feb',
    city: 'Hyderabad',
    region: 'Jubilee Hills Residency',
    title: 'Botanical Gouache Weekend Intensive',
    format: 'Studio Intensive · 1 Day',
    dateLabel: 'Sun, Feb 07 · 10:30 AM',
    venue: 'Banjara Courtyard Atelier, Hyderabad',
    seatsTotal: 16,
    seatsLeft: 7,
    priceInr: 4800,
    priceUsd: 62,
    status: 'open',
    focus: 'Full-day immersion covering petal architecture, botanical composition, and framing your finished 11×14 piece.'
  },
  {
    id: 'ws-udaipur-mar',
    city: 'Udaipur',
    region: 'Lake Pichola Courtyard',
    title: 'Spring Botanical & Courtyard Retreat',
    format: 'Art Retreat · 4 Days',
    dateLabel: 'Mar 18 – 21 · Residential',
    venue: 'Haveli Studio Terrace, Udaipur',
    seatsTotal: 12,
    seatsLeft: 2,
    priceInr: 34000,
    priceUsd: 440,
    status: 'filling_fast',
    focus: 'Four slow days of outdoor plein-air gouache, Mughal floral colour studies, and guided portfolio critique.'
  },
  {
    id: 'ws-jamshedpur-apr',
    city: 'Jamshedpur',
    region: 'Spring Tour',
    title: 'Single-Stroke Petals & Keepsake Cards',
    format: 'Paint Date · 90 Min',
    dateLabel: 'Spring 2027 · Dates Releasing',
    venue: 'Bistupur Partner Gallery',
    seatsTotal: 20,
    seatsLeft: 0,
    priceInr: 2400,
    priceUsd: 32,
    status: 'waitlist',
    focus: 'Beginner-friendly introduction to opaque gouache florals and hand-painted stationery cards.'
  },
  {
    id: 'ws-vietnam-aut',
    city: 'Hoi An & Hue',
    region: 'International Retreat',
    title: 'Lotus & Coastal Gouache Immersion',
    format: 'Art Retreat · 4 Days',
    dateLabel: 'Autumn 2027 · Priority List',
    venue: 'Heritage Garden Residence, Hoi An',
    seatsTotal: 10,
    seatsLeft: 0,
    priceInr: 58000,
    priceUsd: 720,
    status: 'waitlist',
    focus: 'Our signature international detour—lotus studies, coastal karst landscapes, and studio journaling.'
  }
];

export const COLLABORATIONS: CollaborationCase[] = [
  {
    id: 'col-flash',
    partner: 'Flash Paints',
    scope: 'Multi-Year Artist Residency & Palette Curation',
    duration: '2022 – Present',
    summary:
      'Long-term creative partnership spanning pigment testing, signature gouache palette selection, live workshop sponsorships across Indian cities, and educational video series.',
    outcomes: [
      'Custom artist-curated floral gouache palette set',
      'Co-hosted studio workshops in Pune, Hyderabad, and Jaipur',
      'Over 400 documented studio colour studies and demonstrations'
    ]
  },
  {
    id: 'col-potpourri',
    partner: 'Potpourri & Heritage Lifestyle Brands',
    scope: 'Packaging Illustration & Surface Pattern Design',
    duration: 'Recurring Editions',
    summary:
      'Bespoke one-stroke botanical illustrations translated into luxury gift boxes, festive sleeves, scarf prints, and limited retail capsules.',
    outcomes: [
      'Print-ready layered botanical repeat patterns',
      'Custom festival gifting sleeves & collector packaging',
      'VIP client live-painting pop-ups at flagship store launches'
    ]
  }
];

export const PRACTICE_CITIES = [
  'Pune',
  'Hyderabad',
  'Jamshedpur',
  'Mumbai',
  'Delhi',
  'Jaipur',
  'Jodhpur',
  'Udaipur',
  'Bangalore',
  'Kolkata',
  'Pondicherry',
  'Vietnam (Hoi An & Hue)'
];

export function formatMoney(priceInr: number, priceUsd: number, currency: Currency): string {
  if (currency === 'USD') {
    return `$${priceUsd.toLocaleString('en-US')}`;
  }
  return `₹${priceInr.toLocaleString('en-IN')}`;
}
