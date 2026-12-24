export const BUSINESS = {
  name: 'IRFAN Tiles, Sanitary & Ceramics',
  shortName: 'IRFAN SANITARY',
  tagline: 'Quality Products | Modern Living.',
  businessType: 'Wholesale Dealer',
  address: 'Sardar Market, Kangni Wala Bypass, Gujranwala, Pakistan',
  shortAddress: 'Sardar Market, Kangni Wala Bypass, Gujranwala',
  phoneDisplay: '0320 7165318',
  phoneHref: 'tel:+923207165318',
  whatsappNumber: '923207165318',
  tiktokHandle: '@Irfansanitarystore',
  tiktokUrl: 'https://www.tiktok.com/@Irfansanitarystore',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Sardar+Market+Kangni+Wala+Bypass+Gujranwala+Pakistan',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroShowroom: './src/assets/images/hero_luxury_showroom_1798129981941.jpg',
  aboutCollection: './src/assets/images/about_sanitary_collection_1798129979822.jpg',
  bathroomSuite: './src/assets/images/bathroom_dream_suite_1798129981719.jpg',
  kitchenSuite: './src/assets/images/kitchen_modern_suite_1798129987744.jpg',
  goldFaucet: './src/assets/images/product_gold_faucet_1798129987186.jpg',
  ceramicTiles: './src/assets/images/product_ceramic_tiles_1798129982942.jpg',
  kitchenHoods: './src/assets/images/category_kitchen_hoods_1798133356229.jpg',
  waterPlumbing: './src/assets/images/category_water_plumbing_1798133354517.jpg',
  bathroomCabinets: './src/assets/images/category_bathroom_cabinets_1798133356893.jpg',
  chinaItems: './src/assets/images/category_china_items_1798133356495.jpg',
  blackShower: './src/assets/images/product_black_shower_1798133359333.jpg',
  modernCommode: './src/assets/images/product_modern_commode_1798133357799.jpg',
} as const;

export type ArtVariant =
  | 'tiles'
  | 'sanitary'
  | 'faucets'
  | 'showers'
  | 'sinks'
  | 'hoods'
  | 'vanities'
  | 'plumbing'
  | 'cabinets'
  | 'china';

export interface ProductCategory {
  id: string;
  title: string;
  shortDesc: string;
  items: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  artVariant: ArtVariant;
  group: 'Bathrooms' | 'Kitchens' | 'Tiles' | 'Plumbing & More';
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'premium-tiles',
    title: 'Premium Tiles',
    shortDesc: 'Architectural floor, wall, ceramic, and decorative tile collections.',
    items: ['Floor tiles', 'Wall tiles', 'Decorative tiles', 'Ceramic tiles'],
    image: IMAGES.ceramicTiles,
    imageAlt: 'Selection of marble-effect ceramic, charcoal slate, and travertine tiles with brass trim',
    artVariant: 'tiles',
    group: 'Tiles',
  },
  {
    id: 'sanitary-ware',
    title: 'Sanitary Ware',
    shortDesc: 'Clean ceramic forms designed for comfortable, contemporary bathrooms.',
    items: ['Modern toilets', 'Washbasins', 'Commodes', 'Toilet seats'],
    image: IMAGES.aboutCollection,
    imageAlt: 'Ceramic washbasins and wall-hung commode display beside large marble wall slabs',
    imagePosition: 'left center',
    artVariant: 'sanitary',
    group: 'Bathrooms',
  },
  {
    id: 'bathroom-faucets-fittings',
    title: 'Bathroom Faucets & Fittings',
    shortDesc: 'Precision basin mixers, taps, and shower hardware in gold and chrome.',
    items: ['Basin mixers', 'Bathroom taps', 'Shower sets', 'Chrome and gold fittings'],
    image: IMAGES.goldFaucet,
    imageAlt: 'Brushed gold single-lever basin mixer faucet mounted on a travertine counter',
    artVariant: 'faucets',
    group: 'Bathrooms',
  },
  {
    id: 'showers-accessories',
    title: 'Showers & Accessories',
    shortDesc: 'Rainfall systems, hand showers, panels, and matching bath hardware.',
    items: ['Shower systems', 'Hand showers', 'Shower panels', 'Bathroom accessories'],
    image: IMAGES.blackShower,
    imageAlt: 'Matte black rainfall shower head, handheld rail, and mixer mounted on warm ivory marble wall tiles',
    imagePosition: 'center center',
    artVariant: 'showers',
    group: 'Bathrooms',
  },
  {
    id: 'kitchen-sinks',
    title: 'Kitchen Sinks',
    shortDesc: 'Durable stainless steel single and double bowl sinks with faucets.',
    items: ['Stainless steel sinks', 'Double bowl sinks', 'Kitchen faucets', 'Sink accessories'],
    image: IMAGES.kitchenSuite,
    imageAlt: 'Brushed stainless steel double-bowl kitchen sink with high-arc gold faucet',
    imagePosition: 'center bottom',
    artVariant: 'sinks',
    group: 'Kitchens',
  },
  {
    id: 'kitchen-hoods-chulhas',
    title: 'Kitchen Hoods & Chulhas',
    shortDesc: 'Modern ventilation hoods, built-in cooking ranges, and kitchen chulhas.',
    items: ['Kitchen hoods', 'Cooking ranges', 'Kitchen chulhas'],
    image: IMAGES.kitchenHoods,
    imageAlt: 'Sleek black tempered glass slanted chimney kitchen hood above built-in stainless steel gas cooktop',
    imagePosition: 'center center',
    artVariant: 'hoods',
    group: 'Kitchens',
  },
  {
    id: 'bathroom-vanities',
    title: 'Bathroom Vanities',
    shortDesc: 'Moisture-ready PVC and tile vanity cabinets paired with mirrors.',
    items: ['PVC vanities', 'Tile vanities', 'Modern vanity cabinets', 'Bathroom mirrors'],
    image: IMAGES.heroShowroom,
    imageAlt: 'Modern floating dark slate vanity counter with freestanding ceramic vessel basin',
    imagePosition: 'center center',
    artVariant: 'vanities',
    group: 'Bathrooms',
  },
  {
    id: 'water-tanks-plumbing',
    title: 'Water Tanks & Plumbing',
    shortDesc: 'Reliable storage tanks, concealed piping, and essential fittings.',
    items: ['Water tanks', 'Plumbing accessories', 'Pipes and fittings'],
    image: IMAGES.waterPlumbing,
    imageAlt: 'Multi-layer cream and navy water storage tank paired with PPR pipes, brass valves, and braided hoses',
    imagePosition: 'center center',
    artVariant: 'plumbing',
    group: 'Plumbing & More',
  },
  {
    id: 'bathroom-cabinets',
    title: 'Bathroom Cabinets',
    shortDesc: 'Smart corner units, wall storage cabinets, and everyday organizers.',
    items: ['Corner cabinets', 'Storage cabinets', 'Bathroom organizers'],
    image: IMAGES.bathroomCabinets,
    imageAlt: 'Wall-mounted walnut and ivory bathroom storage cabinet and open shelving beside backlit round mirror',
    imagePosition: 'center center',
    artVariant: 'cabinets',
    group: 'Bathrooms',
  },
  {
    id: 'all-china-items',
    title: 'All China Items',
    shortDesc: 'Curated imported sanitary ware, fittings, and modern home accessories.',
    items: ['Imported sanitary products', 'Modern bathroom fittings', 'Kitchen and bathroom accessories'],
    image: IMAGES.chinaItems,
    imageAlt: 'Curated imported vessel basin, brushed gold faucet, matte black dispenser, and chrome towel ring on travertine stone',
    imagePosition: 'center center',
    artVariant: 'china',
    group: 'Plumbing & More',
  },
];

export interface FeaturedProduct {
  id: string;
  name: string;
  categoryLabel: string;
  shortDesc: string;
  inquiryNote: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  artVariant: ArtVariant;
  finishesHint: string;
  highlights: string[];
}

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'golden-basin-faucet',
    name: 'Luxury Golden Basin Faucet',
    categoryLabel: 'Bathroom Faucets',
    shortDesc: 'Sculptural single-lever basin mixer tailored for countertop and vanity basins.',
    inquiryNote: 'Contact us for available designs, dimensions, finishes, and wholesale pricing.',
    image: IMAGES.goldFaucet,
    imageAlt: 'Luxury brushed gold basin mixer faucet over white ceramic vessel sink',
    artVariant: 'faucets',
    finishesHint: 'Gold · Brushed Brass · Chrome',
    highlights: [
      'Smooth contemporary lever profile suited to modern vessel basins',
      'Pairs with matching shower sets and bathroom accessories',
      'Available for individual renovations and wholesale project orders',
    ],
  },
  {
    id: 'modern-black-shower-set',
    name: 'Modern Black Shower Set',
    categoryLabel: 'Showers & Accessories',
    shortDesc: 'Architectural overhead rainfall shower paired with a streamlined hand shower.',
    inquiryNote: 'Ask our team for current models, mounting styles, and wholesale rates.',
    image: IMAGES.blackShower,
    imageAlt: 'Matte black square rainfall shower head with handheld shower on rail and wall mixer',
    imagePosition: 'center center',
    artVariant: 'showers',
    finishesHint: 'Matte Black · Gold · Chrome',
    highlights: [
      'Clean geometric lines crafted for contemporary walk-in enclosures',
      'Includes options across overhead, handheld, and shower panel formats',
      'Inquiry-based selection tailored to your plumbing layout',
    ],
  },
  {
    id: 'ceramic-washbasin',
    name: 'Premium Ceramic Washbasin',
    categoryLabel: 'Sanitary Ware',
    shortDesc: 'Smooth glazed ceramic basin designed as the centerpiece of a refined vanity.',
    inquiryNote: 'Message us on WhatsApp to view currently available shapes and sizes.',
    image: IMAGES.chinaItems,
    imageAlt: 'Sculpted matte white ceramic vessel washbasin beside a brushed gold mixer tap',
    imagePosition: 'center center',
    artVariant: 'sanitary',
    finishesHint: 'Glazed White · Matte White',
    highlights: [
      'Clean rim geometry suited for vanity tops and marble counters',
      'Designed to pair smoothly with deck-mounted or wall-mounted mixers',
      'Available in bulk quantities for builders and retail buyers',
    ],
  },
  {
    id: 'contemporary-commode',
    name: 'Contemporary Commode',
    categoryLabel: 'Sanitary Ware',
    shortDesc: 'Minimalist one-piece and wall-hung commode options for uncluttered spaces.',
    inquiryNote: 'Reach out directly for model photos, seat options, and wholesale terms.',
    image: IMAGES.modernCommode,
    imageAlt: 'Contemporary gloss white one-piece ceramic commode beside brushed gold flush plate',
    imagePosition: 'center center',
    artVariant: 'sanitary',
    finishesHint: 'Gloss White · Modern Ceramic',
    highlights: [
      'Low-profile silhouettes suited to residential and commercial interiors',
      'Coordinated toilet seats and cistern fittings available on inquiry',
      'Guided assistance to match rough-in requirements',
    ],
  },
  {
    id: 'stainless-steel-sink',
    name: 'Stainless Steel Kitchen Sink',
    categoryLabel: 'Kitchen Sinks',
    shortDesc: 'Deep single and double bowl stainless steel sinks built for everyday kitchens.',
    inquiryNote: 'Contact us for bowl configurations, faucet pairings, and wholesale rates.',
    image: IMAGES.kitchenSuite,
    imageAlt: 'Brushed stainless steel double-bowl kitchen sink integrated into marble island',
    imagePosition: 'center bottom',
    artVariant: 'sinks',
    finishesHint: 'Brushed Stainless · Matte Options',
    highlights: [
      'Practical basin depth suited for busy household and modern kitchens',
      'Easy to coordinate with high-arc kitchen faucets and strainers',
      'Bulk supply inquiries welcomed for kitchen fabricators and builders',
    ],
  },
  {
    id: 'modern-kitchen-hood',
    name: 'Modern Kitchen Hood',
    categoryLabel: 'Kitchen Hoods & Chulhas',
    shortDesc: 'Sleek wall-mounted chimney hoods that keep contemporary kitchens crisp and clean.',
    inquiryNote: 'Ask on WhatsApp for available hood widths, styles, and bundled chulha options.',
    image: IMAGES.kitchenHoods,
    imageAlt: 'Modern black glass slanted chimney kitchen hood mounted above stainless gas cooktop',
    imagePosition: 'center top',
    artVariant: 'hoods',
    finishesHint: 'Black Glass · Stainless Steel',
    highlights: [
      'Low-profile architectural design complementing stone and dark cabinetry',
      'Can be paired with matching cooking ranges and kitchen chulhas',
      'Direct showroom guidance for kitchen layout sizing',
    ],
  },
  {
    id: 'luxury-bathroom-vanity',
    name: 'Luxury Bathroom Vanity',
    categoryLabel: 'Bathroom Vanities',
    shortDesc: 'Floating PVC, tile, and wood-tone vanity cabinets with coordinated mirrors.',
    inquiryNote: 'Get in touch for current cabinet finishes, mirror pairings, and pricing.',
    image: IMAGES.bathroomSuite,
    imageAlt: 'Floating walnut and stone double bathroom vanity beneath an illuminated mirror',
    imagePosition: 'center center',
    artVariant: 'vanities',
    finishesHint: 'PVC · Tile · Modern Cabinet Finishes',
    highlights: [
      'Elevated floating formats that maximize floor openness and ease cleaning',
      'Wide storage drawers suited for daily bathroom organization',
      'Available across single-basin and double-basin room layouts',
    ],
  },
  {
    id: 'decorative-ceramic-tiles',
    name: 'Decorative Ceramic Tiles',
    categoryLabel: 'Premium Tiles',
    shortDesc: 'Veined marble, matte travertine, and charcoal slate ceramic tile finishes.',
    inquiryNote: 'Send us your room dimensions on WhatsApp to discuss designs and wholesale rates.',
    image: IMAGES.ceramicTiles,
    imageAlt: 'Curated stack of Calacatta marble, travertine, and charcoal slate ceramic tiles',
    artVariant: 'tiles',
    finishesHint: 'Marble-Effect · Matte Stone · Decorative',
    highlights: [
      'Coordinated wall and floor formats for seamless bathroom and kitchen surfaces',
      'Pair effortlessly with brass, chrome, or matte black fittings',
      'Wholesale carton inquiries available for construction projects',
    ],
  },
];

export type GalleryFilter =
  | 'All'
  | 'Bathrooms'
  | 'Kitchens'
  | 'Tiles'
  | 'Sanitary Ware'
  | 'Accessories';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryFilter, 'All'>;
  caption: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  artVariant: ArtVariant;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Marble & Navy Vanity Sanctuary',
    category: 'Bathrooms',
    caption: 'Design inspiration featuring large-format veined marble walls, floating slate vanity, and brushed gold wall mixer.',
    image: IMAGES.heroShowroom,
    imageAlt: 'Luxury bathroom interior inspiration with veined marble tiles, vessel basin, and gold wall faucet',
    artVariant: 'vanities',
    spanClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[420px]',
  },
  {
    id: 'gal-2',
    title: 'Ceramic & Marble Tile Textures',
    category: 'Tiles',
    caption: 'Curated tile palette pairing ivory marble-effect porcelain with charcoal slate and warm travertine.',
    image: IMAGES.ceramicTiles,
    imageAlt: 'Calacatta marble, travertine, and charcoal slate ceramic tile composition with brass trim',
    artVariant: 'tiles',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Brushed Gold Basin Mixer',
    category: 'Accessories',
    caption: 'Architectural faucet silhouette finished in warm brushed gold over a pale travertine surface.',
    image: IMAGES.goldFaucet,
    imageAlt: 'Studio view of brushed gold basin faucet mounted beside ceramic vessel sink',
    artVariant: 'faucets',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Contemporary Master Shower Suite',
    category: 'Bathrooms',
    caption: 'Design inspiration showcasing walk-in glass enclosure, gold rainfall shower, and illuminated double vanity.',
    image: IMAGES.bathroomSuite,
    imageAlt: 'Modern master bathroom featuring rainfall glass shower and floating wood-and-stone vanity',
    artVariant: 'showers',
    spanClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'gal-5',
    title: 'Modern Sanitary & Basin Lineup',
    category: 'Sanitary Ware',
    caption: 'Design inspiration illustrating coordinated matte ceramic basins, wall-hung commode, and tile display walls.',
    image: IMAGES.aboutCollection,
    imageAlt: 'Sanitary ware display concept with matte white washbasins and wall-hung commode against navy wall',
    artVariant: 'sanitary',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Stainless Sink & Range Hood Kitchen',
    category: 'Kitchens',
    caption: 'Design inspiration combining a double-bowl stainless steel sink, gold pull-down faucet, and black glass hood.',
    image: IMAGES.kitchenSuite,
    imageAlt: 'Modern navy and marble kitchen with double-bowl stainless steel sink and range hood',
    artVariant: 'sinks',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Matte Black Rainfall Shower',
    category: 'Bathrooms',
    caption: 'Frameless glass walk-in shower paired with matte black overhead rain head and handheld mixer.',
    image: IMAGES.blackShower,
    imageAlt: 'Matte black rainfall shower system mounted against ivory marble tiles',
    artVariant: 'showers',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-8',
    title: 'Minimalist Ceramic Commode',
    category: 'Sanitary Ware',
    caption: 'Gloss white one-piece commode paired with a brushed gold dual-flush plate on travertine walls.',
    image: IMAGES.modernCommode,
    imageAlt: 'Modern white ceramic one-piece commode next to brushed gold dual-flush plate',
    artVariant: 'sanitary',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-9',
    title: 'Wall-Mounted Bath Storage Unit',
    category: 'Accessories',
    caption: 'Walnut and ivory bathroom storage cabinet with backlit mirror and brushed gold handles.',
    image: IMAGES.bathroomCabinets,
    imageAlt: 'Walnut and ivory wall-mounted bathroom storage cabinet beside round LED mirror',
    artVariant: 'cabinets',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-10',
    title: 'Black Glass Hood & Built-In Chulha',
    category: 'Kitchens',
    caption: 'Slanted tempered glass chimney hood positioned above a sleek stainless steel gas cooktop.',
    image: IMAGES.kitchenHoods,
    imageAlt: 'Black glass chimney kitchen hood over stainless steel built-in gas hob',
    artVariant: 'hoods',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-11',
    title: 'Curated Imported Sanitary Display',
    category: 'Accessories',
    caption: 'Coordinated imported vessel basin, brushed gold faucet, matte black dispenser, and chrome hardware.',
    image: IMAGES.chinaItems,
    imageAlt: 'Imported sanitary accessories and porcelain vessel basin displayed on travertine pedestal',
    artVariant: 'china',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-12',
    title: 'Water Tank & Plumbing Essentials',
    category: 'Accessories',
    caption: 'Multi-layer rooftop water storage tank arranged alongside precision PPR piping and brass valves.',
    image: IMAGES.waterPlumbing,
    imageAlt: 'Cream and navy multi-layer water storage tank with brass plumbing valves and PPR fittings',
    artVariant: 'plumbing',
    spanClass: 'aspect-[4/3]',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    id: 'quality',
    title: 'Premium Quality',
    description: 'Carefully selected product range.',
  },
  {
    id: 'wholesale',
    title: 'Wholesale Dealer',
    description: 'Competitive wholesale pricing.',
  },
  {
    id: 'solutions',
    title: 'Complete Solutions',
    description: 'Bathroom and kitchen products.',
  },
  {
    id: 'support',
    title: 'Customer Support',
    description: 'Assistance with product selection.',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'selection',
    number: '01',
    title: 'Quality Product Selection',
    description: 'A diverse range of tiles and sanitary products.',
  },
  {
    id: 'rates',
    number: '02',
    title: 'Competitive Wholesale Rates',
    description: 'Attractive pricing for wholesale buyers.',
  },
  {
    id: 'variety',
    number: '03',
    title: 'Complete Product Variety',
    description: 'Bathroom and kitchen essentials in one place.',
  },
  {
    id: 'designs',
    number: '04',
    title: 'Modern Designs',
    description: 'Contemporary styles for modern homes.',
  },
  {
    id: 'assistance',
    number: '05',
    title: 'Customer Assistance',
    description: 'Help with product inquiries and selection.',
  },
  {
    id: 'whatsapp',
    number: '06',
    title: 'Convenient WhatsApp Contact',
    description: 'Contact us directly for product information and orders.',
  },
] as const;

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Explore Products',
    description: 'Browse our product categories and discover available designs.',
  },
  {
    step: '02',
    title: 'Contact Us',
    description: 'Send us your product inquiry through WhatsApp.',
  },
  {
    step: '03',
    title: 'Confirm Details',
    description: 'Discuss product selection, pricing, and availability with our team.',
  },
  {
    step: '04',
    title: 'Place Your Order',
    description: 'Confirm your order directly with IRFAN Sanitary.',
  },
] as const;

export interface TestimonialSlot {
  id: string;
  label: string;
  quote: string;
  attribution: string;
  source: string;
}

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-1',
    label: 'Verified Review Slot 01',
    quote:
      'Reserved for genuine feedback from a homeowner who selected tiles, sanitary ware, or bathroom fittings at IRFAN Sanitary.',
    attribution: 'Customer Name — Pending Verified Review',
    source: 'Verified source will appear once published',
  },
  {
    id: 'slot-2',
    label: 'Verified Review Slot 02',
    quote:
      'Reserved for genuine feedback from a builder, contractor, or architect working with our wholesale team in Gujranwala.',
    attribution: 'Contractor / Buyer — Pending Verified Review',
    source: 'Verified source will appear once published',
  },
  {
    id: 'slot-3',
    label: 'Verified Review Slot 03',
    quote:
      'Reserved for genuine feedback from a kitchen renovation client who inquired about sinks, hoods, chulhas, or accessories.',
    attribution: 'Customer Name — Pending Verified Review',
    source: 'Verified source will appear once published',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Where is IRFAN Sanitary located?',
    answer: 'We are located at Sardar Market, Kangni Wala Bypass, Gujranwala, Pakistan.',
  },
  {
    id: 'faq-2',
    question: 'What products do you offer?',
    answer:
      'We offer tiles, sanitary ware, ceramics, bathroom accessories, kitchen sinks, kitchen hoods, vanities, and various home improvement products.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer wholesale products?',
    answer: 'Yes, we operate as a wholesale dealer. Contact us for wholesale pricing and bulk inquiries.',
  },
  {
    id: 'faq-4',
    question: 'How can I inquire about product prices?',
    answer: 'You can contact us directly through WhatsApp at 0320 7165318.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer bathroom and kitchen accessories?',
    answer: 'Yes, we offer a range of bathroom and kitchen accessories.',
  },
  {
    id: 'faq-6',
    question: 'How can I contact IRFAN Sanitary?',
    answer: 'Call or WhatsApp us at 0320 7165318.',
  },
  {
    id: 'faq-7',
    question: 'Can I visit your store?',
    answer: 'Yes, visit us at Sardar Market, Kangni Wala Bypass, Gujranwala.',
  },
] as const;

export const CONTACT_CATEGORY_OPTIONS = [
  'Premium Tiles',
  'Sanitary Ware',
  'Bathroom Faucets & Fittings',
  'Showers & Accessories',
  'Kitchen Sinks',
  'Kitchen Hoods & Chulhas',
  'Bathroom Vanities',
  'Water Tanks & Plumbing',
  'Bathroom Cabinets',
  'All China Items',
  'Wholesale / Bulk Inquiry',
] as const;
