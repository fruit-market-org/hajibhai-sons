/**
 * ---------------------------------------------------------------------------
 *  HAJIBHAI & SONS — SITE CONTENT
 * ---------------------------------------------------------------------------
 *  Every piece of business information shown on the website lives here.
 *  Edit this file to update names, numbers, products, partners, copy, etc.
 *  No other file needs to change for routine content updates.
 * ---------------------------------------------------------------------------
 */

import type { FruitKind } from "@/components/FruitArt";

/* ----------------------------- Company basics ----------------------------- */

export const COMPANY = {
  name: "Hajibhai & Sons",
  shortName: "Hajibhai",
  tagline: "Fresh Fruits, Trusted Since 1997",
  description:
    "Hajibhai & Sons is a family-run fruit trading business established in 1997, supplying pineapple, teti (muskmelon), tarbuch (watermelon), exotic fruits and every seasonal fruit to retailers, wholesalers and businesses.",
  foundedYear: 1997,
  yearsOfExperience: "30",
  customersServed: "2000",
  email: "hajibhaisons786@gmail.com",
  /** Optional — leave empty ("") to hide. */
  address: "",
  businessHours: "Open all days · Early morning to evening",
  siteUrl: "https://hajibhaisons.com",
} as const;

/* -------------------------------- WhatsApp -------------------------------- */

/** Country code used to build WhatsApp links (India = 91). */
export const COUNTRY_CODE = "91";

/** Default message pre-filled when a visitor taps a WhatsApp button. */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Hajibhai & Sons, I would like to enquire about your fruits.";

export type WhatsAppContact = {
  label: string;
  number: string; // 10-digit local number
};

/** The first number is used as the primary WhatsApp contact across the site. */
export const WHATSAPP_NUMBERS: WhatsAppContact[] = [
  { label: "Samirbhai", number: "9327712464" },
  { label: "Shabbirbhai", number: "9825016820" },
  { label: "Abrarbhai", number: "9638376668" },
];

/* ---------------------------------- Social --------------------------------- */

/** Leave empty ("") to hide the icon. */
export const SOCIAL = {
  instagram: "",
  facebook: "",
} as const;

/* -------------------------------- Navigation ------------------------------- */

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

/* ---------------------------------- Stats ---------------------------------- */

export const STATS = [
  { value: String(COMPANY.foundedYear), label: "Established" },
  { value: `${COMPANY.yearsOfExperience}+`, label: "Years of Experience" },
  { value: `${COMPANY.customersServed}+`, label: "Happy Customers" },
  { value: "100%", label: "Fresh Produce" },
] as const;

/* ---------------------------------- Hero ----------------------------------- */

export const HERO = {
  eyebrow: `Fruit Merchants · Since ${COMPANY.foundedYear}`,
  title: "Nature's finest fruits, delivered with three decades of trust.",
  subtitle:
    "From juicy pineapples and sweet teti to crisp tarbuch and handpicked exotic fruits — Hajibhai & Sons brings you every type of fruit, fresh from the source.",
  primaryCta: "Explore Products",
  secondaryCta: "WhatsApp Us",
} as const;

/* -------------------------------- Products --------------------------------- */

export type ProductCategory = "Signature" | "Seasonal" | "Exotic";

export type Product = {
  name: string;
  localName?: string;
  category: ProductCategory;
  description: string;
  art: FruitKind;
  /** Optional photo URL (e.g. "/images/pineapple.jpg"). Falls back to the illustration. */
  image?: string;
};

export const PRODUCT_HIGHLIGHT =
  "Pineapple · Teti · Tarbuch · Exotic — and all types of fruits";

export const PRODUCT_CATEGORIES: { name: ProductCategory; description: string }[] = [
  {
    name: "Signature",
    description: "The fruits we are best known for — sourced in bulk, every season.",
  },
  {
    name: "Seasonal",
    description: "Fresh seasonal favourites, available round the year as harvests change.",
  },
  {
    name: "Exotic",
    description: "Premium imported and exotic varieties for discerning customers.",
  },
];

export const PRODUCTS: Product[] = [
  {
    name: "Pineapple",
    localName: "Ananas",
    category: "Signature",
    description: "Golden, juicy and perfectly sweet-tangy pineapples supplied in bulk.",
    art: "pineapple",
  },
  {
    name: "Muskmelon",
    localName: "Teti",
    category: "Signature",
    description: "Fragrant, honey-sweet teti picked at peak ripeness.",
    art: "muskmelon",
  },
  {
    name: "Watermelon",
    localName: "Tarbuch",
    category: "Signature",
    description: "Crisp, deep-red and refreshing tarbuch — a summer essential.",
    art: "watermelon",
  },
  {
    name: "Mango",
    localName: "Keri",
    category: "Seasonal",
    description: "Kesar, Alphonso and more of India's most loved mango varieties.",
    art: "mango",
  },
  {
    name: "Banana",
    localName: "Kela",
    category: "Seasonal",
    description: "Naturally ripened bananas, available all year round.",
    art: "banana",
  },
  {
    name: "Apple",
    localName: "Safarjan",
    category: "Seasonal",
    description: "Crunchy, fresh apples from the finest orchards.",
    art: "apple",
  },
  {
    name: "Orange",
    localName: "Santra",
    category: "Seasonal",
    description: "Juicy oranges and mosambi, bursting with citrus flavour.",
    art: "orange",
  },
  {
    name: "Pomegranate",
    localName: "Dadam",
    category: "Seasonal",
    description: "Ruby-red pomegranates with sweet, jewel-like arils.",
    art: "pomegranate",
  },
  {
    name: "Grapes",
    localName: "Draksh",
    category: "Seasonal",
    description: "Fresh green and black grapes, firm and sweet.",
    art: "grapes",
  },
  {
    name: "Papaya",
    localName: "Papaiyu",
    category: "Seasonal",
    description: "Ripe, buttery papayas packed with natural goodness.",
    art: "papaya",
  },
  {
    name: "Dragon Fruit",
    category: "Exotic",
    description: "Vibrant dragon fruit with a delicate, refreshing taste.",
    art: "dragonfruit",
  },
  {
    name: "Kiwi",
    category: "Exotic",
    description: "Tangy, vitamin-rich kiwis with a bright green heart.",
    art: "kiwi",
  },
  {
    name: "Avocado",
    category: "Exotic",
    description: "Creamy, premium avocados for cafés, hotels and homes.",
    art: "avocado",
  },
  {
    name: "Strawberry",
    category: "Exotic",
    description: "Sweet, fragrant strawberries in their prime season.",
    art: "strawberry",
  },
];

/* ------------------------------ Why choose us ------------------------------ */

export const WHY_CHOOSE_US = [
  {
    title: "Three Decades of Trust",
    description: `Serving customers since ${COMPANY.foundedYear} with honesty, fair prices and consistent quality.`,
    icon: "trust",
  },
  {
    title: "Always Fresh",
    description: "Fruits are sourced daily and handled with care to reach you at their freshest.",
    icon: "fresh",
  },
  {
    title: "All Types of Fruits",
    description: "Signature, seasonal and exotic — one trusted source for every fruit you need.",
    icon: "variety",
  },
  {
    title: "Bulk & Wholesale Supply",
    description: "Reliable supply for retailers, hotels, caterers, juice centres and events.",
    icon: "bulk",
  },
] as const;

/* ---------------------------------- About ---------------------------------- */

export const ABOUT = {
  heading: "A family legacy rooted in freshness",
  paragraphs: [
    `Hajibhai & Sons began its journey in ${COMPANY.foundedYear} with a simple promise — to deliver fresh, quality fruits at honest prices. What started as a small family fruit business has grown into a trusted name, built one satisfied customer at a time.`,
    `Over the past ${COMPANY.yearsOfExperience} years we have served more than ${COMPANY.customersServed} customers, specialising in pineapple, teti (muskmelon), tarbuch (watermelon) and exotic fruits, while supplying all types of seasonal fruits throughout the year.`,
    "Today the business is run by the family's next generation, who carry forward the same values of trust, quality and personal service that the business was founded upon.",
  ],
  mission:
    "To bring the freshest fruits from farm to customer, with fairness, reliability and a personal touch in every deal.",
  vision:
    "To be the most trusted fruit merchant for every retailer, business and household we serve.",
  values: [
    { title: "Quality", description: "Only the best produce makes it to our customers." },
    { title: "Honesty", description: "Fair pricing and transparent dealings, always." },
    { title: "Reliability", description: "On-time supply you can plan your business around." },
    { title: "Relationships", description: "Customers who have stayed with us for decades." },
  ],
} as const;

/* ------------------------------ Journey / history -------------------------- */

export const MILESTONES = [
  {
    year: String(COMPANY.foundedYear),
    title: "The beginning",
    description: "Hajibhai & Sons is founded as a family fruit business.",
  },
  {
    year: "2000s",
    title: "Growing the range",
    description: "Became a go-to source for pineapple, teti and tarbuch.",
  },
  {
    year: "2010s",
    title: "Going exotic",
    description: "Expanded into exotic and premium fruit varieties.",
  },
  {
    year: "Today",
    title: `${COMPANY.customersServed}+ customers`,
    description: `${COMPANY.yearsOfExperience} years on, serving customers with all types of fruits.`,
  },
] as const;

/* --------------------------------- Partners -------------------------------- */

export type Partner = {
  name: string;
  role: string;
  phone: string;
  /** Optional — leave empty ("") to hide. */
  address: string;
};

export const PARTNERS: Partner[] = [
  { name: "Shabbirbhai", role: "Partner", phone: "9825016820", address: "" },
  { name: "Samirbhai", role: "Partner", phone: "9327712464", address: "" },
  { name: "Abrarbhai", role: "Partner", phone: "9638376668", address: "" },
];

/* --------------------------------- Gallery --------------------------------- */

export type GalleryItem = {
  title: string;
  caption: string;
  art: FruitKind;
  /** Optional photo URL (e.g. "/gallery/shop-front.jpg"). Falls back to the illustration. */
  image?: string;
  /** Visual size on large screens. */
  size?: "tall" | "wide" | "regular";
};

export const GALLERY: GalleryItem[] = [
  { title: "Pineapple Harvest", caption: "Fresh pineapple stock", art: "pineapple", size: "tall" },
  { title: "Summer Tarbuch", caption: "Crisp watermelons in season", art: "watermelon", size: "wide" },
  { title: "Sweet Teti", caption: "Fragrant muskmelons", art: "muskmelon" },
  { title: "King of Fruits", caption: "Seasonal mango stock", art: "mango" },
  { title: "Exotic Corner", caption: "Dragon fruit & more", art: "dragonfruit", size: "tall" },
  { title: "Citrus Fresh", caption: "Oranges & mosambi", art: "orange" },
  { title: "Ruby Red", caption: "Hand-sorted pomegranates", art: "pomegranate", size: "wide" },
  { title: "Vineyard Fresh", caption: "Green & black grapes", art: "grapes" },
  { title: "Orchard Picks", caption: "Crunchy apples", art: "apple" },
  { title: "Green Gold", caption: "Premium avocados", art: "avocado" },
  { title: "Tropical Sunshine", caption: "Ripe papayas", art: "papaya", size: "wide" },
  { title: "Berry Season", caption: "Fresh strawberries", art: "strawberry" },
];

/* ---------------------------------- Contact -------------------------------- */

export const CONTACT = {
  heading: "Let's talk fruits",
  subtitle:
    "For orders, prices and bulk enquiries, message us directly on WhatsApp. We usually reply within a few hours.",
} as const;

/* ------------------------------------ CTA ---------------------------------- */

export const CTA = {
  title: "Looking for fresh fruits in bulk?",
  subtitle: "Message us on WhatsApp for today's stock and best prices.",
} as const;
