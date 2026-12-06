export type PageId = 'home' | 'about' | 'menu' | 'gallery' | 'reviews' | 'contact' | 'booking';

export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Breads'
  | 'Rice'
  | 'Desserts'
  | 'Beverages';

export type DishMotif =
  | 'spring-roll'
  | 'crispy-corn'
  | 'chicken-curry'
  | 'naan'
  | 'roti'
  | 'rice'
  | 'ice-cream'
  | 'lime-soda'
  | 'cold-coffee'
  | 'fresh-juice';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number; // Sample INR price — easily editable
  description: string;
  dietary: 'Veg' | 'Non-Veg';
  highlight?: 'Popular' | "Chef's Special";
  image?: string;
  imageAlt?: string;
  motif?: DishMotif;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interior' | 'Dining Area' | 'Signature Dishes' | 'Family Ambience';
  caption: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  occasion: string;
  rating: number;
  date: string;
  comment: string;
  isDemo: boolean;
}

export interface SpecialOffer {
  id: string;
  title: string;
  timing: string;
  summary: string;
  terms: string;
}

// Centralized business details — replace placeholders with verified restaurant info
export const RESTAURANT_INFO = {
  name: 'Royal Family Restaurant',
  tagline: 'Warm North Indian Hospitality in Patna',
  city: 'Patna, Bihar, India',
  address: 'Boring Road Crossing, Patna, Bihar 800001',
  addressPlaceholderNote: 'Sample street placeholder — replace with verified Patna address',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+910000000000',
  phonePlaceholderNote: 'Replace with verified restaurant contact number',
  whatsappNumber: '910000000000',
  email: 'hello@example.com',
  hours: 'Monday to Sunday: 11:00 AM – 11:00 PM',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Boring+Road+Patna+Bihar+India',
};

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_royal_dining_1796546181835.jpg',
  paneerTikka: '/src/assets/images/dish_paneer_tikka_1796546182307.jpg',
  royalCurries: '/src/assets/images/dish_royal_curries_1796546182134.jpg',
  chickenBiryani: '/src/assets/images/dish_chicken_biryani_1796546182104.jpg',
  gulabJamun: '/src/assets/images/dish_gulab_jamun_1796546182325.jpg',
  diningInterior: '/src/assets/images/interior_family_dining_1796546183214.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Breads',
  'Rice',
  'Desserts',
  'Beverages',
];

// All prices are sample INR rates and can be edited directly here
export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'veg-spring-roll',
    name: 'Veg Spring Roll',
    category: 'Starters',
    price: 149,
    description:
      'Crisp golden pastry rolls filled with finely shredded seasonal vegetables, glass noodles, and aromatic ginger-garlic spices, served with house sweet-chili dip.',
    dietary: 'Veg',
    motif: 'spring-roll',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Starters',
    price: 229,
    description:
      'Soft cottage cheese cubes marinated overnight in hung curd, roasted cumin, and Kashmiri chili, char-grilled over charcoal skewers with peppers and mint chutney.',
    dietary: 'Veg',
    highlight: 'Popular',
    image: IMAGES.paneerTikka,
    imageAlt: 'Char-grilled Paneer Tikka skewers served with mint chutney at Royal Family Restaurant Patna',
  },
  {
    id: 'crispy-corn',
    name: 'Crispy Corn',
    category: 'Starters',
    price: 179,
    description:
      'Sweet corn kernels tossed in a light seasoned crust, flash-fried until crisp, and finished with spring onions, black pepper, and fresh lime.',
    dietary: 'Veg',
    motif: 'crispy-corn',
  },

  // Main Course
  {
    id: 'shahi-paneer',
    name: 'Shahi Paneer',
    category: 'Main Course',
    price: 249,
    description:
      'Velvety cashew, saffron, and cardamom gravy enveloping tender paneer cubes, balanced with slow-simmered tomatoes and a delicate swirl of fresh cream.',
    dietary: 'Veg',
    highlight: "Chef's Special",
    image: IMAGES.royalCurries,
    imageAlt: 'Shahi Paneer and rich curries served in hammered copper bowls',
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 269,
    description:
      'Slow-simmered vine tomato makhani gravy enriched with white butter, kasuri methi, and roasted spices for a classic family favorite.',
    dietary: 'Veg',
    highlight: 'Popular',
    image: IMAGES.royalCurries,
    imageAlt: 'Paneer Butter Masala in copper handi alongside tandoor naan',
  },
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    category: 'Main Course',
    price: 299,
    description:
      'Bone-in chicken slow-braised in an aromatic onion-tomato homestyle masala with whole cloves, bay leaf, freshly ground coriander, and ginger juliennes.',
    dietary: 'Non-Veg',
    motif: 'chicken-curry',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    category: 'Main Course',
    price: 249,
    description:
      'Aged long-grain basmati rice layered over spiced chicken in a sealed earthen handi, steamed with saffron milk, mint, caramelized onions, and cooling raita.',
    dietary: 'Non-Veg',
    highlight: "Chef's Special",
    image: IMAGES.chickenBiryani,
    imageAlt: 'Steaming Chicken Biryani in an earthen handi pot with raita',
  },

  // Breads
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    category: 'Breads',
    price: 49,
    description:
      'Hand-stretched leavened flatbread baked on the clay tandoor wall until pillowy and blistered, brushed generously with melted butter.',
    dietary: 'Veg',
    highlight: 'Popular',
    motif: 'naan',
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti',
    category: 'Breads',
    price: 20,
    description:
      'Wholesome stone-ground whole wheat flatbread baked crisp in our charcoal clay oven, served hot from the tandoor.',
    dietary: 'Veg',
    motif: 'roti',
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    category: 'Breads',
    price: 69,
    description:
      'Soft tandoor-baked naan topped with freshly minced roasted garlic, nigella seeds, chopped coriander, and clarified butter.',
    dietary: 'Veg',
    highlight: "Chef's Special",
    motif: 'naan',
  },

  // Rice
  {
    id: 'veg-pulao',
    name: 'Veg Pulao',
    category: 'Rice',
    price: 149,
    description:
      'Fragrant basmati rice tempered with whole garam masala, green peas, carrots, and toasted cashews.',
    dietary: 'Veg',
    motif: 'rice',
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice',
    category: 'Rice',
    price: 129,
    description:
      'Fluffy basmati rice gently sautéed in pure ghee with crackling roasted cumin seeds and fresh coriander.',
    dietary: 'Veg',
    motif: 'rice',
  },

  // Desserts
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 79,
    description:
      'Warm khoya dumplings fried to a deep golden finish and steeped in rose-cardamom saffron syrup with crushed pistachios.',
    dietary: 'Veg',
    highlight: 'Popular',
    image: IMAGES.gulabJamun,
    imageAlt: 'Warm Gulab Jamun garnished with pistachios and rose petals in a brass bowl',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    category: 'Desserts',
    price: 99,
    description:
      'Two creamy scoops available in classic vanilla bean, rich Belgian chocolate, or Alphonso mango.',
    dietary: 'Veg',
    motif: 'ice-cream',
  },

  // Beverages
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda',
    category: 'Beverages',
    price: 69,
    description:
      'Sparkling chilled soda with freshly squeezed Kagzi lime juice, prepared sweet, salted, or mixed.',
    dietary: 'Veg',
    motif: 'lime-soda',
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'Beverages',
    price: 119,
    description:
      'Rich espresso blended with chilled milk and dark cocoa, served frothy over ice.',
    dietary: 'Veg',
    highlight: 'Popular',
    motif: 'cold-coffee',
  },
  {
    id: 'fresh-juice',
    name: 'Fresh Juice',
    category: 'Beverages',
    price: 99,
    description:
      'Seasonal cold-pressed fruit juice prepared fresh to order with no added preservatives.',
    dietary: 'Veg',
    motif: 'fresh-juice',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Family Dining Hall',
    category: 'Interior',
    caption: 'Warm walnut paneling, cream leather banquettes, and soft lantern lighting designed for unhurried family evenings.',
    image: IMAGES.diningInterior,
    alt: 'Royal Family Restaurant main dining hall with warm lantern lighting and upholstered banquettes in Patna',
  },
  {
    id: 'gal-2',
    title: 'Evening Celebration Table',
    category: 'Family Ambience',
    caption: 'Generous multi-generational seating arranged around shared platters, copper bowls, and attentive table service.',
    image: IMAGES.heroFeast,
    alt: 'Families dining together around a walnut table spread with Indian dishes at Royal Family Restaurant',
  },
  {
    id: 'gal-3',
    title: 'Charcoal Paneer Tikka',
    category: 'Signature Dishes',
    caption: 'Smoky tandoor-charred cottage cheese skewers served with house-ground emerald mint chutney.',
    image: IMAGES.paneerTikka,
    alt: 'Paneer Tikka skewers plated on dark slate with mint chutney and lime',
  },
  {
    id: 'gal-4',
    title: 'Copper Handi Curries & Garlic Naan',
    category: 'Signature Dishes',
    caption: 'Slow-simmered Shahi Paneer and Paneer Butter Masala paired with blistered Garlic Naan straight from the tandoor.',
    image: IMAGES.royalCurries,
    alt: 'Shahi Paneer and Paneer Butter Masala in hammered copper handis with Garlic Naan',
  },
  {
    id: 'gal-5',
    title: 'Earthen Pot Chicken Biryani',
    category: 'Dining Area',
    caption: 'Aromatic saffron-infused basmati biryani sealed in clay pots to lock in whole-spice fragrance.',
    image: IMAGES.chickenBiryani,
    alt: 'Chicken Biryani served in an earthen handi with brass bowl of raita',
  },
  {
    id: 'gal-6',
    title: 'Saffron Cardamom Gulab Jamun',
    category: 'Signature Dishes',
    caption: 'Served warm in traditional brassware with crushed green pistachios and fragrant rose petals.',
    image: IMAGES.gulabJamun,
    alt: 'Warm Gulab Jamun in saffron syrup garnished with pistachios',
  },
];

// Clearly marked sample/demo reviews until real guest feedback is supplied
export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Ananya & Rajesh Verma',
    occasion: 'Family Anniversary Dinner',
    rating: 5,
    date: 'Sample Review · Nov 2026',
    comment:
      'We hosted our parents’ anniversary dinner with ten guests. The seating was spacious, the Paneer Butter Masala and Garlic Naan arrived piping hot, and the staff paced every course thoughtfully.',
    isDemo: true,
  },
  {
    id: 'rev-2',
    name: 'Siddharth Kumar',
    occasion: 'Weekend Lunch',
    rating: 5,
    date: 'Sample Review · Oct 2026',
    comment:
      'The Chicken Biryani had wonderful saffron aroma and tender meat without being overly greasy. Comfortable atmosphere where you can actually hold a conversation with family.',
    isDemo: true,
  },
  {
    id: 'rev-3',
    name: 'Priya Sinha',
    occasion: 'Evening Coffee & Starters',
    rating: 4,
    date: 'Sample Review · Oct 2026',
    comment:
      'Stopped by with college friends for Paneer Tikka, Crispy Corn, and Cold Coffee. Clean dining room, courteous service, and fair pricing for the portion sizes.',
    isDemo: true,
  },
  {
    id: 'rev-4',
    name: 'Dr. Arvind Mishra',
    occasion: 'Sunday Family Gathering',
    rating: 5,
    date: 'Sample Review · Sep 2026',
    comment:
      'A reliable spot in Patna when visiting with elders and children alike. Mild spice adjustments for the kids were handled cheerfully, and the warm Gulab Jamun finished the meal nicely.',
    isDemo: true,
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-1',
    title: 'Family Feast Platter Preview',
    timing: 'Daily · 12:00 PM – 4:00 PM',
    summary:
      'Sample lunch pairing: Choose any two Main Course curries, four assorted Tandoori Rotis or Butter Naans, Jeera Rice, and two Gulab Jamuns for effortless family sharing.',
    terms: 'Sample promotional card — customize exact bundle pricing prior to launch.',
  },
  {
    id: 'offer-2',
    title: 'Group & Celebration Dining',
    timing: 'Advance Table Requests',
    summary:
      'Planning a birthday dinner, anniversary, or student farewell in Patna? Reserve adjoining banquettes for groups of 8 to 20 guests with curated starter trays.',
    terms: 'Subject to seating availability; confirm directly with restaurant management.',
  },
];

export const SPECIALTIES = [
  {
    index: '01',
    title: 'Clay-Oven Tandoor Craft',
    description:
      'Every Paneer Tikka skewer, Butter Naan, and Garlic Naan is baked fresh to order in a high-heat charcoal tandoor for gentle smokiness and crisp edges.',
  },
  {
    index: '02',
    title: 'Slow-Simmered Copper Handis',
    description:
      'Signature gravies like Shahi Paneer and Paneer Butter Masala are prepared in small batches using whole spices, ripe tomatoes, and fresh dairy cream.',
  },
  {
    index: '03',
    title: 'Aromatic Dum Biryani',
    description:
      'Aged basmati rice steamed under seal with saffron, caramelized onions, and hand-ground garam masala for distinct, fluffy grains.',
  },
  {
    index: '04',
    title: 'Multi-Generational Comfort',
    description:
      'Thoughtfully spaced tables, attentive hospitality, and balanced spice customization welcoming children, couples, students, and elders alike.',
  },
];
