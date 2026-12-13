export type ProductCategory =
  | 'All'
  | 'Collectibles'
  | 'Educational Toys'
  | 'Tech & Gadgets'
  | 'Games'
  | 'Lifestyle & Gifts';

export type AudienceGroup = 'Everyone' | 'Kids (4–12)' | 'Teens & Adults';

export type GiftOccasion =
  | 'Birthday'
  | 'Creative Play'
  | 'Smart Desk'
  | 'Family Game Night';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  audience: Exclude<AudienceGroup, 'Everyone'>[];
  occasions: GiftOccasion[];
  ageLabel: string;
  price: number;
  image?: string;
  isGiftBoxVisual?: boolean;
  availability: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  variants: ProductVariant[];
}

export const STORE_INFO = {
  name: 'Kidults & Co.',
  tagline: 'Toys, Tech, Gadgets & Lifestyle for Kids and Adults',
  shortLocation: 'Market Yard, Pune',
  addressLines: [
    "C' Wing, Vastushree Complex, 45/46,",
    'Pitale Nagar Colony, Burhani Colony,',
    'Market Yard, Pune, Maharashtra 411037',
  ],
  fullAddress:
    "C' Wing, Vastushree Complex, 45/46, Pitale Nagar Colony, Burhani Colony, Market Yard, Pune, Maharashtra 411037",
  googleMapsUrl: 'https://maps.app.goo.gl/239dWKbeVPytk7Xi7?g_st=ac',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Vastushree+Complex+Pitale+Nagar+Colony+Burhani+Colony+Market+Yard+Pune+411037&t=&z=16&ie=UTF8&iwloc=&output=embed',
  storefrontImage: '/src/assets/images/storefront_interior_1797142725855.jpg',
  hours: [
    { days: 'Monday – Saturday', time: '10:30 AM – 9:00 PM' },
    { days: 'Sunday', time: '11:00 AM – 9:00 PM' },
  ],
  freeDeliveryThreshold: 1499,
};

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Collectibles',
  'Educational Toys',
  'Tech & Gadgets',
  'Games',
  'Lifestyle & Gifts',
];

export const AUDIENCES: AudienceGroup[] = [
  'Everyone',
  'Kids (4–12)',
  'Teens & Adults',
];

export const PRODUCTS: Product[] = [
  {
    id: 'valiant-mk7-bot',
    sku: 'KC-COL-104',
    name: 'Valiant MK-7 Articulated Mecha Figure',
    category: 'Collectibles',
    audience: ['Teens & Adults', 'Kids (4–12)'],
    occasions: ['Birthday', 'Smart Desk'],
    ageLabel: 'Ages 8+',
    price: 2499,
    image: '/src/assets/images/product_collectible_bot_1797142725717.jpg',
    availability: 'In Stock in Pune Store',
    shortDescription:
      '28-point articulated matte cobalt and brushed-alloy designer mecha figurine built for play and shelf display.',
    fullDescription:
      'Engineered with die-cast joint cores and a satin matte cobalt finish, the Valiant MK-7 balances collector-grade detailing with durable poseability. Includes interchangeable hand gestures and a weighted display base.',
    highlights: [
      '28 articulated joints with smooth tension control',
      'Height: 21 cm — ideal for bookshelves and desk setups',
      'Includes collector window box and numbered serial card',
    ],
    variants: [
      { id: 'cobalt-silver', label: 'Cobalt / Alloy' },
      { id: 'stealth-graphite', label: 'Graphite Edition', priceDelta: 300 },
    ],
  },
  {
    id: 'archibridge-stem-kit',
    sku: 'KC-EDU-218',
    name: 'ArchiBridge Magnetic & Gear STEM Kit',
    category: 'Educational Toys',
    audience: ['Kids (4–12)'],
    occasions: ['Birthday', 'Creative Play'],
    ageLabel: 'Ages 5–12',
    price: 1899,
    image: '/src/assets/images/product_stem_builder_1797142724410.jpg',
    availability: 'In Stock in Pune Store',
    shortDescription:
      '64-piece translucent magnetic geometry tiles paired with interlocking beechwood gears for working bridge builds.',
    fullDescription:
      'Designed to turn structural physics into hands-on play, ArchiBridge combines strong food-grade ABS magnetic polygons with natural smoothly milled beechwood gear towers. Kids learn tension, gear ratios, and symmetry without screens.',
    highlights: [
      '64 modular tiles, pillars, and functioning wooden gear axles',
      'BPA-free ultrasonic sealed magnets for long-term safety',
      'Includes 24-page illustrated engineering challenge booklet',
    ],
    variants: [
      { id: 'starter-64', label: '64-Piece Studio Set' },
      { id: 'master-112', label: '112-Piece Master Set', priceDelta: 1100 },
    ],
  },
  {
    id: 'tactile-pixel-speaker',
    sku: 'KC-TCH-309',
    name: 'KeyBeat Pixel Matrix Desk Speaker',
    category: 'Tech & Gadgets',
    audience: ['Teens & Adults'],
    occasions: ['Birthday', 'Smart Desk'],
    ageLabel: 'Teens & Adults',
    price: 3299,
    image: '/src/assets/images/product_pixel_speaker_1797142728072.jpg',
    availability: 'Limited Run · In Stock',
    shortDescription:
      'Mechanical-switch macro keypad, warm amber pixel clock, and crisp 12W Bluetooth desk speaker in one quirky unit.',
    fullDescription:
      'Part desk companion, part tactile fidget toy, KeyBeat features hot-swappable blue mechanical keycaps for playback control, a knurled aluminum volume dial, and a crisp dot-matrix clock display over USB-C and Bluetooth 5.3.',
    highlights: [
      'Tactile mechanical media keys + rotary aluminum volume knob',
      'Warm amber pixel clock, pomodoro timer, and visualizer modes',
      '10-hour rechargeable battery with braided USB-C cable included',
    ],
    variants: [
      { id: 'charcoal-cobalt', label: 'Slate / Cobalt' },
      { id: 'chalk-amber', label: 'Chalk / Amber' },
    ],
  },
  {
    id: 'chronicles-of-odyssey',
    sku: 'KC-GAM-412',
    name: 'Chronicles of Odyssey Strategy Board Game',
    category: 'Games',
    audience: ['Kids (4–12)', 'Teens & Adults'],
    occasions: ['Family Game Night', 'Birthday'],
    ageLabel: '2–5 Players · Ages 10+',
    price: 2199,
    image: '/src/assets/images/product_board_game_1797142729143.jpg',
    availability: 'In Stock in Pune Store',
    shortDescription:
      'Modular hexagonal territory exploration game with sculpted solid-wood tokens and linen-finish expedition cards.',
    fullDescription:
      'Built for replayable family game nights and tabletop fans alike, Chronicles of Odyssey plays in 45 minutes with zero player elimination. Chart uncharted islands, trade resources, and build settlements across a new modular map every session.',
    highlights: [
      '36 thick textured terrain hexes and 48 carved wooden pieces',
      'Easy 10-minute learn time with deep strategic replayability',
      'Average playtime: 40–55 minutes for 2 to 5 players',
    ],
    variants: [
      { id: 'base-edition', label: 'Standard Box' },
      { id: 'bundle-expansion', label: 'Box + Seafront Expansion', priceDelta: 850 },
    ],
  },
  {
    id: 'orbit-kinetic-lamp',
    sku: 'KC-LIF-506',
    name: 'Orbit Magnetic Balance Lamp & Desk Tray',
    category: 'Lifestyle & Gifts',
    audience: ['Teens & Adults'],
    occasions: ['Smart Desk', 'Birthday'],
    ageLabel: 'Home & Studio',
    price: 2799,
    image: '/src/assets/images/product_kinetic_lamp_1797142727584.jpg',
    availability: 'In Stock in Pune Store',
    shortDescription:
      'Switch on warm ambient lighting by snapping two suspended steel spheres together inside a brushed aluminum halo.',
    fullDescription:
      'A conversation-starting quirky gadget for bedrooms, study desks, and creative studios. Lift the lower magnetic sphere to suspend it mid-air and trigger the warm 3000K diffuser ring. Paired with a matching modular tray for pens and essentials.',
    highlights: [
      'Magnetic levitation switch with eye-friendly warm LED ring',
      'Brushed anodized aluminum frame with USB-C power cord',
      'Optional modular organizer tray for eyewear, pens, and notebooks',
    ],
    variants: [
      { id: 'lamp-only', label: 'Balance Lamp Only' },
      { id: 'lamp-and-tray', label: 'Lamp + Modular Tray', priceDelta: 900 },
    ],
  },
  {
    id: 'kidults-curated-gift-box',
    sku: 'KC-GFT-601',
    name: 'Kidults & Co. Curated Mystery Gift Box',
    category: 'Lifestyle & Gifts',
    audience: ['Kids (4–12)', 'Teens & Adults'],
    occasions: ['Birthday', 'Creative Play', 'Smart Desk', 'Family Game Night'],
    ageLabel: 'Custom Age Curated',
    price: 1499,
    isGiftBoxVisual: true,
    availability: 'Hand-Packed Same Day',
    shortDescription:
      'Hand-picked assortment of 3–4 surprise toys, desk gadgets, or tabletop games wrapped in signature gift packaging.',
    fullDescription:
      'Not sure what to pick? Tell us the age and interest at checkout or in-store at Market Yard, and our team hand-curates a themed box combining a hero item plus clever pocket gadgets and puzzles worth more than the box price.',
    highlights: [
      'Guaranteed 3 to 4 hand-picked items matched to age and vibe',
      'Arrives in heavy reusable magnetic keepsake gift box',
      'Complimentary handwritten note card included',
    ],
    variants: [
      { id: 'mini-box', label: 'Explorer Box (3 items)' },
      { id: 'deluxe-box', label: 'Collector Box (5 items)', priceDelta: 1000 },
      { id: 'mega-box', label: 'Ultimate Gift Box (7 items)', priceDelta: 2000 },
    ],
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
