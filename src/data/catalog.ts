import { MEDIA_ASSETS } from './brandConfig';

export type PageView = 'home' | 'culinary' | 'beauty' | 'lip-studio' | 'contact';

export type CulinaryCategory =
  | 'All'
  | 'Cakes'
  | 'Pastries & Treats'
  | 'Small Chops & Trays'
  | 'Event Catering';

export interface CulinaryItem {
  id: string;
  name: string;
  category: Exclude<CulinaryCategory, 'All'>;
  subtitle: string;
  description: string;
  startingPrice: number;
  priceUnit: string;
  leadTime: string;
  serves: string;
  image?: string;
  accentColor: string;
  highlights: string[];
}

export interface BeautyService {
  id: string;
  name: string;
  category: 'Bridal' | 'Glam & Events' | 'Editorial & Personal';
  price: number;
  duration: string;
  description: string;
  includes: string[];
  featured?: boolean;
}

export interface BeautyPortfolioItem {
  id: string;
  title: string;
  style: string;
  occasion: string;
  image?: string;
  palette: [string, string, string];
  notes: string;
}

export type LipCategory =
  | 'All'
  | 'Lip Gloss'
  | 'Lip Oil'
  | 'Lip Balm'
  | 'Scrubs & Masks'
  | 'Gift Sets';

export interface LipShade {
  name: string;
  hex: string;
  finish: string;
  description: string;
}

export interface LipProduct {
  id: string;
  name: string;
  category: Exclude<LipCategory, 'All'>;
  tagline: string;
  price: number;
  size: string;
  availability: 'In Stock' | 'Limited Batch';
  description: string;
  keyIngredients: string[];
  howToUse: string;
  image?: string;
  packagingType: 'gloss-tube' | 'oil-bottle' | 'balm-jar' | 'scrub-jar' | 'mask-jar' | 'gift-box';
  shades: LipShade[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  division: 'Mumtas Culinary' | 'Mumtas Beauty' | 'Mumtas Lip Studio';
  quote: string;
  outcome: string;
}

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: 'cul-wedding-cake',
    name: 'Bespoke Multi-Tier Wedding Cake',
    category: 'Cakes',
    subtitle: 'Hand-sculpted buttercream & sugar artistry',
    description:
      'Custom architectural two-to-four tier wedding cakes finished with silky Swiss meringue buttercream, delicate wafer florals, and 24k edible gold leaf accents.',
    startingPrice: 280000,
    priceUnit: 'from',
    leadTime: '3 weeks notice',
    serves: '80 – 250 guests',
    image: MEDIA_ASSETS.culinaryCake,
    accentColor: '#E8CFCB',
    highlights: ['Rich Red Velvet, Vanilla Bean & Spiced Fruit', 'Complimentary Tasting Consultation', 'Venue Setup & Styling'],
  },
  {
    id: 'cul-birthday-cake',
    name: 'Signature Celebration & Birthday Cake',
    category: 'Cakes',
    subtitle: 'Tailored flavours & editorial finishes',
    description:
      'Tall, velvety layered celebration cakes crafted for milestone birthdays, bridal showers, and intimate dinners. Available in chocolate fudge, caramel lotus, coconut cream, and red velvet.',
    startingPrice: 55000,
    priceUnit: 'from',
    leadTime: '48 – 72 hours notice',
    serves: '15 – 40 guests',
    image: MEDIA_ASSETS.heroEditorial,
    accentColor: '#E5D6C3',
    highlights: ['Custom Colour Palette & Plaque', 'Moist 3-Layer Signature Sponge', 'Luxury Keepsake Cake Box'],
  },
  {
    id: 'cul-small-chops',
    name: 'Executive Small Chops & Suya Platter',
    category: 'Small Chops & Trays',
    subtitle: 'Golden puff-puff, samosas, spring rolls & spiced suya',
    description:
      'Crisp, hot, and generously seasoned Nigerian party favourites styled for effortless hosting. Includes signature golden puff-puff, minced beef samosas, vegetable spring rolls, peppered gizzard, and tender suya skewers.',
    startingPrice: 48000,
    priceUnit: 'per platter',
    leadTime: '24 – 48 hours notice',
    serves: '12 – 15 guests',
    image: MEDIA_ASSETS.culinaryCatering,
    accentColor: '#D6BE9F',
    highlights: ['Freshly Fried Before Dispatch', 'House-Made Pepper & Mint Dips', 'Event-Ready Presentation'],
  },
  {
    id: 'cul-dessert-box',
    name: 'Mumtas Luxe Dessert & Pastry Box',
    category: 'Pastries & Treats',
    subtitle: 'Cupcakes, gourmet cookies & glazed doughnuts',
    description:
      'A ribbon-tied gift and hosting box filled with swirled buttercream cupcakes, warm brown-butter chocolate chip cookies, filled brioche doughnuts, and flaky butter pastries.',
    startingPrice: 32000,
    priceUnit: 'box of 12',
    leadTime: '24 hours notice',
    serves: '6 – 10 guests',
    accentColor: '#E8CFCB',
    highlights: ['6 Signature Cupcakes + 4 Cookies + 2 Brioche Doughnuts', 'Custom Handwritten Gift Note', 'Ideal for Gifting & Brunch'],
  },
  {
    id: 'cul-party-trays',
    name: 'Curated Party Food Trays',
    category: 'Small Chops & Trays',
    subtitle: 'Smoky party jollof, grilled meats & gourmet sides',
    description:
      'Generously portioned warm catering trays prepared for housewarmings, birthdays, and family celebrations. Choose smoky party jollof, seafood fried rice, asun, peppered turkey, and sweet dodo.',
    startingPrice: 85000,
    priceUnit: 'per full tray',
    leadTime: '48 hours notice',
    serves: '15 – 20 guests',
    accentColor: '#DFC7B2',
    highlights: ['Smoky Party Jollof & Fried Rice', 'Peppered Turkey, Asun & Chicken', 'Sealed Thermal Delivery'],
  },
  {
    id: 'cul-pastries-assortment',
    name: 'Artisan Doughnuts, Cookies & Cupcake Suite',
    category: 'Pastries & Treats',
    subtitle: 'Handcrafted morning & tea-time bakes',
    description:
      'Fluffy hand-glazed brioche doughnuts (salted caramel, dark cocoa, vanilla bean), chewy double-chocolate sea salt cookies, and delicate floral cupcakes baked fresh every morning.',
    startingPrice: 24000,
    priceUnit: 'set of 12',
    leadTime: '24 hours notice',
    serves: '8 – 12 guests',
    accentColor: '#E5D6C3',
    highlights: ['Zero Preservatives', 'Belgian Cocoa & Real Madagascar Vanilla', 'Available in Mixed Boxes'],
  },
  {
    id: 'cul-event-catering',
    name: 'Full-Service Event & Special Occasion Catering',
    category: 'Event Catering',
    subtitle: 'End-to-end menu curation & hospitality',
    description:
      'Complete culinary production for weddings, engagements, milestone dinners, and private soirées—pairing authentic Nigerian classics with refined continental starters and live dessert stations.',
    startingPrice: 450000,
    priceUnit: 'packages from',
    leadTime: '2 weeks notice',
    serves: '50 – 300+ guests',
    image: MEDIA_ASSETS.culinaryCatering,
    accentColor: '#D9C2A8',
    highlights: ['Bespoke Menu Planning', 'Chafing & Table Styling', 'Dedicated Serving Staff'],
  },
  {
    id: 'cul-corporate-catering',
    name: 'Corporate Boardroom & Launch Catering',
    category: 'Event Catering',
    subtitle: 'Individually plated pastry boxes & executive lunches',
    description:
      'Polished hospitality for brand launches, executive retreats, and studio shoots. Features neatly boxed breakfast pastries, savoury small chops cups, and warm plated lunches delivered on schedule.',
    startingPrice: 165000,
    priceUnit: 'for 25 guests',
    leadTime: '72 hours notice',
    serves: '25+ guests',
    accentColor: '#E3D5C5',
    highlights: ['Branded Ribbon Option', 'Punctual Morning & Midday Drops', 'Dietary-Friendly Selections'],
  },
];

export const BEAUTY_SERVICES: BeautyService[] = [
  {
    id: 'bty-bridal',
    name: 'White Wedding Bridal Experience',
    category: 'Bridal',
    price: 250000,
    duration: '3.5 hours + touch-up kit',
    featured: true,
    description:
      'Timeless, luminous, sweat-resistant bridal artistry tailored to photograph effortlessly from morning vows to the final reception dance.',
    includes: [
      'Luxury skin prep & hydration ritual',
      'Full bridal glam with custom lash placement',
      'Complimentary Mumtas Lip Studio gloss for touch-ups',
      '1 outfit-change refresh (optional extended stay available)',
    ],
  },
  {
    id: 'bty-traditional',
    name: 'Traditional Wedding & Engagement Glam',
    category: 'Bridal',
    price: 220000,
    duration: '3 hours + gele styling coordination',
    featured: true,
    description:
      'Rich, regal complexion work and sculpted bronze-or-plum eyes crafted to complement coral beads, aso-oke, and vibrant traditional fabrics.',
    includes: [
      'Long-wear humidity-proof foundation finish',
      'Custom eye look coordinated with attire & beads',
      'Neck, collarbone & shoulder radiant glow',
      'Mumtas Lip Studio hydration prep & signature lip combo',
    ],
  },
  {
    id: 'bty-soft-glam',
    name: 'Signature Soft Glam',
    category: 'Glam & Events',
    price: 55000,
    duration: '75 minutes',
    description:
      'Effortless skin-like radiance with feathered brows, softly diffused neutrals, delicate lashes, and a plush glossy lip.',
    includes: [
      'Dewy or satin skin prep',
      'Natural sculpted complexion',
      'Wispy strip or individual lashes',
    ],
  },
  {
    id: 'bty-full-glam',
    name: 'Red Carpet & Full Glam',
    category: 'Glam & Events',
    price: 75000,
    duration: '90 minutes',
    description:
      'High-impact sculpted beauty with dimensional smokey or shimmer lids, precision liner, and long-wear camera-ready perfection.',
    includes: [
      'Full coverage velvet-matte or radiant finish',
      'Custom cut-crease, shimmer, or smokey eye',
      'Luxury mink-effect lashes & setting lock',
    ],
  },
  {
    id: 'bty-birthday-party',
    name: 'Birthday & Event Celebration Glam',
    category: 'Glam & Events',
    price: 65000,
    duration: '90 minutes',
    description:
      'Designed for birthday shoots, owambe celebrations, dinners, and milestone nights where you want to feel unforgettable.',
    includes: [
      'Tailored soft or full glam finish',
      'Flash-photography tested complexion',
      'Travel-size blotting & lip gloss sample',
    ],
  },
  {
    id: 'bty-photoshoot',
    name: 'Editorial & Campaign Photoshoot Artistry',
    category: 'Editorial & Personal',
    price: 95000,
    duration: 'Half-day (up to 4 hours)',
    description:
      'Studio-lit editorial makeup with on-set touch-ups and look transitions for lookbooks, portraits, and brand campaigns.',
    includes: [
      'Initial primary look + 1 look refresh',
      'On-set shine control & lip gloss maintenance',
      'High-definition texture-preserving skin work',
    ],
  },
  {
    id: 'bty-personal-session',
    name: 'One-on-One Personal Makeup Session',
    category: 'Editorial & Personal',
    price: 110000,
    duration: '3 hours private coaching',
    description:
      'An intimate hands-on lesson teaching you how to master your own everyday soft glam and evening transition using curated products.',
    includes: [
      'Personal makeup bag audit & shade matching',
      'Step-by-step guided application on your own face',
      'Curated product recommendation guide & Mumtas Lip Oil',
    ],
  },
];

export const BEAUTY_PORTFOLIO: BeautyPortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Champagne Morning Bride',
    style: 'Luminous Soft Glam',
    occasion: 'White Wedding · Lagos',
    image: MEDIA_ASSETS.beautyBridal,
    palette: ['#5A392B', '#C99A93', '#E8CFCB'],
    notes: 'Skin-first radiance, champagne inner-corner glow, and Mumtas Silk Gloss in Rose Petal.',
  },
  {
    id: 'port-2',
    title: 'Regal Coral & Gold',
    style: 'Traditional Bridal Full Glam',
    occasion: 'Traditional Engagement · Abuja',
    image: MEDIA_ASSETS.beautyTraditional,
    palette: ['#4A2C21', '#B5925B', '#D9A188'],
    notes: 'Warm bronze smokey lid paired with rich chocolate-caramel lip combo crafted to honour coral beadwork.',
  },
  {
    id: 'port-3',
    title: 'Golden Hour Editorial',
    style: 'Velvet Bronze Glam',
    occasion: 'Birthday Studio Shoot',
    palette: ['#3C241C', '#A97A57', '#E5D6C3'],
    notes: 'Sculpted warm contour, brushed-up feathered brows, and high-shine Honey Dew Lip Oil.',
  },
  {
    id: 'port-4',
    title: 'Owambe Evening Radiance',
    style: 'Event Full Glam',
    occasion: 'Luxury Reception Guest',
    palette: ['#472B24', '#B5925B', '#E8CFCB'],
    notes: 'Humidity-locked velvet finish with softly smoked espresso liner and plush cocoa gloss.',
  },
];

export const LIP_PRODUCTS: LipProduct[] = [
  {
    id: 'lip-velvet-gloss',
    name: 'Velvet Silk Lip Gloss Collection',
    category: 'Lip Gloss',
    tagline: 'Cushiony, non-sticky glass shine with vitamin E & jojoba',
    price: 9500,
    size: '6.5 ml',
    availability: 'In Stock',
    description:
      'Our signature plush lip gloss wraps lips in mirror-like radiance without heaviness or stickiness. Infused with cold-pressed jojoba oil, shea butter esters, and antioxidant vitamin E to keep lips soft all day.',
    keyIngredients: ['Cold-Pressed Jojoba Oil', 'Vitamin E Acetate', 'Refined Shea Esters', 'Warm Vanilla Aroma'],
    howToUse: 'Glide directly onto bare lips for a sheer glossy wash, or layer over brown lip liner for a sculpted luxury lip combo.',
    image: MEDIA_ASSETS.lipStudioCollection,
    packagingType: 'gloss-tube',
    shades: [
      {
        name: 'Rose Petal',
        hex: '#CFA0A2',
        finish: 'Sheer Blush Gloss',
        description: 'Soft dusty rose tint that flatters warm and deep complexions.',
      },
      {
        name: 'Velvet Cocoa',
        hex: '#7A4C3E',
        finish: 'Rich Caramel-Brown Gloss',
        description: 'Warm melted-chocolate nude inspired by Lagos golden hour.',
      },
      {
        name: 'Champagne Shimmer',
        hex: '#E6D4BC',
        finish: 'Micro-Pearl Clear Gloss',
        description: 'Crystal clear glass sheen laced with ultra-fine champagne gold pearls.',
      },
      {
        name: 'Spiced Berry',
        hex: '#8C3E4A',
        finish: 'Juicy Plum-Berry Gloss',
        description: 'Buildable wine-rose tint for effortless evening glamour.',
      },
    ],
  },
  {
    id: 'lip-honey-oil',
    name: 'Golden Nectar Hydrating Lip Oil',
    category: 'Lip Oil',
    tagline: 'Weightless botanical oil-serum for mirror shine & deep repair',
    price: 11500,
    size: '6 ml',
    availability: 'In Stock',
    description:
      'A silky conditioning lip oil that delivers the visual shine of a gloss with the deep nourishment of a botanical serum. Formulated with squalane, sweet almond oil, and rosehip oil to soften dry lips instantly.',
    keyIngredients: ['Olive-Derived Squalane', 'Sweet Almond Oil', 'Rosehip Seed Oil', 'Chamomile Extract'],
    howToUse: 'Sweep across clean lips throughout the day or apply generously before makeup prep to prime lips seamlessly.',
    packagingType: 'oil-bottle',
    shades: [
      {
        name: 'Amber Honey',
        hex: '#C98A3A',
        finish: 'Translucent Golden Sheen',
        description: 'Clear warm honey finish with subtle sweet vanilla-nectar scent.',
      },
      {
        name: 'Blush Hibiscus',
        hex: '#C46C72',
        finish: 'Sheer Rosy Tint',
        description: 'Delicate zobo-inspired sheer berry-pink flush.',
      },
      {
        name: 'Cocoa Dew',
        hex: '#875743',
        finish: 'Warm Espresso Tint',
        description: 'Sheer bronzed cocoa tint for an elevated no-makeup glow.',
      },
    ],
  },
  {
    id: 'lip-butter-balm',
    name: 'Crème de Shea Cushion Lip Balm',
    category: 'Lip Balm',
    tagline: 'Rich whipped West African shea & cocoa butter barrier balm',
    price: 7500,
    size: '12 g',
    availability: 'In Stock',
    description:
      'Ultra-comforting daily lip balm crafted with unrefined West African shea butter, raw cocoa butter, and plant lanolin alternatives. Melts on contact to soothe chapped lips with a velvety satin sheen.',
    keyIngredients: ['Unrefined Shea Butter', 'Raw Cocoa Butter', 'Beeswax Alternative', 'Sweet Orange & Vanilla'],
    howToUse: 'Warm a small amount on clean fingertips and press onto lips morning, noon, and night.',
    packagingType: 'balm-jar',
    shades: [
      {
        name: 'Vanilla Cream',
        hex: '#EBD9C8',
        finish: 'Untinted Satin',
        description: 'Pure buttery softness with a delicate patisserie vanilla note.',
      },
      {
        name: 'Soft Guava',
        hex: '#D89A94',
        finish: 'Sheer Blush',
        description: 'Subtle healthy pink wash for everyday freshness.',
      },
    ],
  },
  {
    id: 'lip-rose-scrub',
    name: 'Rose & Brown Sugar Polishing Lip Scrub',
    category: 'Scrubs & Masks',
    tagline: 'Fine cane sugar exfoliant suspended in nourishing botanical oils',
    price: 8500,
    size: '20 g',
    availability: 'In Stock',
    description:
      'Gently buffs away dry flakes while cocooning lips in jojoba, castor oil, and crushed rose botanicals. Leaves lips pillow-soft and smooth so lip glosses and matte lipsticks glide effortlessly.',
    keyIngredients: ['Ultra-Fine Raw Cane Sugar', 'Damask Rose Petal Powder', 'Golden Jojoba Oil', 'Vitamin E'],
    howToUse: 'Massage a pea-sized scoop over damp lips in gentle circles for 30 seconds, then tissue off or rinse with warm water.',
    packagingType: 'scrub-jar',
    shades: [
      {
        name: 'Rose Sugar',
        hex: '#D59895',
        finish: 'Exfoliating Polish',
        description: 'Delicate rosewater and sweet brown sugar aroma.',
      },
      {
        name: 'Spiced Cocoa Bean',
        hex: '#7C5141',
        finish: 'Exfoliating Polish',
        description: 'Warm chocolate-sugar blend inspired by Mumtas Culinary.',
      },
    ],
  },
  {
    id: 'lip-overnight-mask',
    name: 'Velvet Dreams Overnight Lip Mask',
    category: 'Scrubs & Masks',
    tagline: 'Intensive sleeping nectar for plumper, restored morning lips',
    price: 12000,
    size: '15 g',
    availability: 'In Stock',
    description:
      'A cocooning overnight treatment packed with ceramides, hyaluronic filling spheres, and mango seed butter that locks in moisture for eight hours so you wake up to visibly smoother, supple lips.',
    keyIngredients: ['Mango Seed Butter', 'Hyaluronic Micro-Spheres', 'Plant Ceramides', 'Berry Seed Oil'],
    howToUse: 'Apply a generous glossy coat before sleep. Wake up and gently buff away excess for soft, prepped lips.',
    packagingType: 'mask-jar',
    shades: [
      {
        name: 'Berry Crème',
        hex: '#B76D74',
        finish: 'Plush Sleeping Balm',
        description: 'Soft blush jelly-balm with a subtle wild berry vanilla fragrance.',
      },
    ],
  },
  {
    id: 'lip-hydration-duo',
    name: 'Everyday Hydration Lip Care Duo',
    category: 'Gift Sets',
    tagline: 'Crème de Shea Balm + Golden Nectar Lip Oil paired in linen pouch',
    price: 18000,
    size: 'Full-Size Duo',
    availability: 'In Stock',
    description:
      'Our essential daily lip hydration pairing—prep and nourish with Crème de Shea Cushion Balm, then seal in luminous glass shine with Golden Nectar Lip Oil. Presented in a reusable champagne cotton pouch.',
    keyIngredients: ['Shea Butter', 'Squalane', 'Rosehip Oil', 'Vitamin E'],
    howToUse: 'Layer the balm first to lock in moisture, then top with lip oil for high-gloss luminosity.',
    packagingType: 'gift-box',
    shades: [
      {
        name: 'Honey & Cream Edit',
        hex: '#CFA26B',
        finish: 'Clear Golden + Satin',
        description: 'Amber Honey Lip Oil paired with Vanilla Cream Balm.',
      },
      {
        name: 'Blush Rose Edit',
        hex: '#CC8D8D',
        finish: 'Rosy Sheer Duo',
        description: 'Blush Hibiscus Lip Oil paired with Soft Guava Balm.',
      },
    ],
  },
  {
    id: 'lip-signature-gift-set',
    name: 'The Mumtas Complete Lip Ritual Box',
    category: 'Gift Sets',
    tagline: '4-piece luxury keepsake box: Scrub, Mask, Lip Oil & Velvet Gloss',
    price: 36500,
    size: '4 Full-Size Essentials',
    availability: 'Limited Batch',
    description:
      'The ultimate self-care or gifting indulgence. Housed in a magnetic champagne-and-gold keepsake box, this ritual unites our Rose Sugar Lip Scrub, Overnight Lip Mask, Golden Nectar Lip Oil, and your choice of Velvet Silk Lip Gloss.',
    keyIngredients: ['Complete 4-Step Ritual', 'Luxury Magnetic Gift Box', 'Complimentary Gift Card'],
    howToUse: 'Polish with the Scrub, treat overnight with the Mask, nourish daily with Lip Oil, and finish with Velvet Silk Gloss.',
    image: MEDIA_ASSETS.lipStudioCollection,
    packagingType: 'gift-box',
    shades: [
      {
        name: 'Champagne Rose Ritual',
        hex: '#CFA0A2',
        finish: 'Complete 4-Piece Edit',
        description: 'Includes Rose Petal Gloss, Amber Honey Oil, Rose Scrub & Berry Crème Mask.',
      },
      {
        name: 'Cocoa Luxe Ritual',
        hex: '#7A4C3E',
        finish: 'Complete 4-Piece Edit',
        description: 'Includes Velvet Cocoa Gloss, Cocoa Dew Oil, Spiced Cocoa Scrub & Berry Crème Mask.',
      },
    ],
  },
];

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Amina Balogun',
    role: 'Bride & Host (Sample Client)',
    city: 'Victoria Island, Lagos',
    division: 'Mumtas Beauty',
    quote:
      'My traditional engagement makeup stayed luminous for twelve hours through dancing and outdoor portraits without creasing once. Every photographer asked who did my skin.',
    outcome: 'Booked both Traditional Bridal Glam and reception touch-up kit',
  },
  {
    id: 'test-2',
    name: 'Chidinma Okafor',
    role: 'Corporate Event Lead (Sample Client)',
    city: 'Ikoyi, Lagos',
    division: 'Mumtas Culinary',
    quote:
      'We ordered a two-tier champagne birthday cake and executive small chops platters for 60 guests. Everything arrived warm, exquisitely plated, and guests cleared every tray within an hour.',
    outcome: 'Custom 2-tier cake & 5 executive small chops platters',
  },
  {
    id: 'test-3',
    name: 'Zainab Adeyemi',
    role: 'Creative Director (Sample Client)',
    city: 'Wuse II, Abuja',
    division: 'Mumtas Lip Studio',
    quote:
      'Velvet Cocoa gloss layered over the Golden Nectar Lip Oil has completely replaced every luxury gloss in my handbag—zero stickiness and genuinely hydrating in Harmattan weather.',
    outcome: 'Repeat order of The Mumtas Complete Lip Ritual Box',
  },
  {
    id: 'test-4',
    name: 'Toluwanimi Adesina',
    role: 'Birthday Celebrant (Sample Client)',
    city: 'Lekki Phase 1, Lagos',
    division: 'Mumtas Culinary',
    quote:
      'Having one house handle my birthday photoshoot glam, my dessert gift boxes, and my dinner cake made the whole weekend feel calm, cohesive, and effortlessly elevated.',
    outcome: 'Full 3-division Mumtas birthday experience',
  },
];
