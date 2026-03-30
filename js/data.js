export const storeInfo = {
  name: "Big Bags",
  city: "Burgas",
  phone: "+359 56 123 987",
  email: "hello@bigbags.bg",
  instagram: "https://instagram.com/bigbagsburgas",
  facebook: "https://facebook.com/bigbagsburgas",
  tiktok: "https://tiktok.com/@bigbagsburgas",
  address: "6 Aleksandrovska St, Burgas, Bulgaria"
};

export const categories = [
  { id: "all", labelKey: "category.all" },
  { id: "suitcases", labelKey: "category.suitcases" },
  { id: "backpacks", labelKey: "category.backpacks" },
  { id: "travel-bags", labelKey: "category.travelBags" },
  { id: "wallets", labelKey: "category.wallets" },
  { id: "covers", labelKey: "category.covers" }
];

export const segments = [
  { id: "all", labelKey: "segment.all" },
  { id: "men", labelKey: "segment.men" },
  { id: "women", labelKey: "segment.women" },
  { id: "children", labelKey: "segment.children" },
  { id: "business", labelKey: "segment.business" },
  { id: "outdoor", labelKey: "segment.outdoor" },
  { id: "unisex", labelKey: "segment.unisex" }
];

export const sizes = [
  { id: "all", labelKey: "size.all" },
  { id: "20", labelKey: "size.20" },
  { id: "24", labelKey: "size.24" },
  { id: "28", labelKey: "size.28" },
  { id: "s", labelKey: "size.s" },
  { id: "m", labelKey: "size.m" },
  { id: "l", labelKey: "size.l" },
  { id: "32l", labelKey: "size.32l" },
  { id: "45l", labelKey: "size.45l" },
  { id: "one-size", labelKey: "size.oneSize" }
];

export const products = [
  {
    id: "voyager-pro-28",
    name: "Voyager Pro 28\"",
    category: "suitcases",
    size: "28",
    segment: "unisex",
    price: 279,
    originalPrice: 349,
    short: "Expandable hard-shell suitcase with silent spinner wheels.",
    description:
      "A premium polycarbonate case designed for long-haul travel, with TSA lock and anti-scratch surface.",
    imageFront: "linear-gradient(145deg, #40667d, #1f3545)",
    imageBack: "linear-gradient(145deg, #678ea6, #2d4c5f)"
  },
  {
    id: "metro-lite-24",
    name: "Metro Lite 24\"",
    category: "suitcases",
    size: "24",
    segment: "women",
    price: 259,
    short: "Lightweight check-in suitcase with reinforced corners.",
    description:
      "Balanced durability and low weight for efficient packing, featuring compression straps and wet pocket.",
    imageFront: "linear-gradient(145deg, #9f5f3f, #643820)",
    imageBack: "linear-gradient(145deg, #c68761, #7f482f)"
  },
  {
    id: "cabin-one-20",
    name: "Cabin One 20\"",
    category: "suitcases",
    size: "20",
    segment: "business",
    price: 169,
    originalPrice: 219,
    short: "Carry-on ready with smooth telescopic handle.",
    description:
      "Compact dimensions accepted by most airlines and practical interior divider for short trips.",
    imageFront: "linear-gradient(145deg, #1f4e5f, #18333c)",
    imageBack: "linear-gradient(145deg, #2f6d83, #204757)"
  },
  {
    id: "duffel-nomad-45",
    name: "Nomad Duffel 45L",
    category: "travel-bags",
    size: "45l",
    segment: "outdoor",
    price: 149,
    short: "Water-resistant duffel with shoe compartment.",
    description:
      "A versatile weekender bag for gym and travel, with shoulder strap and reinforced base panel.",
    imageFront: "linear-gradient(145deg, #4e5d68, #283037)",
    imageBack: "linear-gradient(145deg, #6e7a83, #3d4851)"
  },
  {
    id: "weekender-heritage",
    name: "Heritage Weekender",
    category: "travel-bags",
    size: "one-size",
    segment: "women",
    price: 159,
    originalPrice: 189,
    short: "Structured travel bag with metal hardware finish.",
    description:
      "Classic silhouette and roomy interior, made for stylish short escapes and business travel.",
    imageFront: "linear-gradient(145deg, #815136, #3f2617)",
    imageBack: "linear-gradient(145deg, #a47152, #5c3725)"
  },
  {
    id: "cross-city-brief",
    name: "Cross City Brief",
    category: "travel-bags",
    size: "one-size",
    segment: "business",
    price: 139,
    short: "Slim commuter bag with laptop compartment.",
    description:
      "Designed for city mobility, with padded 15-inch sleeve and quick-access front panel.",
    imageFront: "linear-gradient(145deg, #365466, #1b303b)",
    imageBack: "linear-gradient(145deg, #56758a, #2b4554)"
  },
  {
    id: "wallet-zenith",
    name: "Zenith Leather Wallet",
    category: "wallets",
    size: "one-size",
    segment: "men",
    price: 69,
    short: "Full-grain leather wallet with RFID lining.",
    description:
      "Elegant bifold profile with six card slots and hidden pocket for secure everyday carry.",
    imageFront: "linear-gradient(145deg, #9d6a4a, #613a23)",
    imageBack: "linear-gradient(145deg, #bf8b66, #7a4b2f)"
  },
  {
    id: "wallet-slimline",
    name: "Slimline Card Wallet",
    category: "wallets",
    size: "one-size",
    segment: "women",
    price: 39,
    originalPrice: 49,
    short: "Ultra-compact wallet for minimal carry.",
    description:
      "A low-profile design with premium stitching and pull-tab card access.",
    imageFront: "linear-gradient(145deg, #445b6c, #213341)",
    imageBack: "linear-gradient(145deg, #63798a, #344b5c)"
  },
  {
    id: "wallet-tri-fold",
    name: "TriFold Traveler",
    category: "wallets",
    size: "one-size",
    segment: "unisex",
    price: 59,
    short: "Travel-friendly wallet with coin pocket.",
    description:
      "Smart organization for cash, cards and receipts with secure snap closure.",
    imageFront: "linear-gradient(145deg, #91614a, #522f1e)",
    imageBack: "linear-gradient(145deg, #ac7a62, #6f4833)"
  },
  {
    id: "cover-airflex-m",
    name: "AirFlex Cover M",
    category: "covers",
    size: "m",
    segment: "unisex",
    price: 29,
    short: "Stretch fabric suitcase protector (M).",
    description:
      "Keeps your case clean and scratch-free during airport handling, with zipper opening for handles.",
    imageFront: "linear-gradient(145deg, #56646f, #2b363f)",
    imageBack: "linear-gradient(145deg, #7b8893, #45515a)"
  },
  {
    id: "cover-airflex-l",
    name: "AirFlex Cover L",
    category: "covers",
    size: "l",
    segment: "unisex",
    price: 28,
    originalPrice: 35,
    short: "Durable luggage cover (L) with elastic fit.",
    description:
      "A protective layer for larger suitcases with reinforced seams for repeated travel.",
    imageFront: "linear-gradient(145deg, #8e6148, #4f3121)",
    imageBack: "linear-gradient(145deg, #af7a60, #6d4631)"
  },
  {
    id: "cover-clearshield",
    name: "ClearShield Cover",
    category: "covers",
    size: "one-size",
    segment: "unisex",
    price: 39,
    short: "Transparent rain and scratch shield.",
    description:
      "Weather-ready PVC protector to keep your case visible and protected.",
    imageFront: "linear-gradient(145deg, #4f6472, #243743)",
    imageBack: "linear-gradient(145deg, #748997, #425967)"
  },
  {
    id: "backpack-urban-commute",
    name: "Urban Commute Pack",
    category: "backpacks",
    size: "m",
    segment: "men",
    price: 119,
    short: "Modern backpack with anti-theft back pocket.",
    description:
      "Built for workdays with USB charging port access, laptop sleeve and breathable straps.",
    imageFront: "linear-gradient(145deg, #3a5668, #182f3c)",
    imageBack: "linear-gradient(145deg, #577488, #2d4c5e)"
  },
  {
    id: "backpack-mountain-lite",
    name: "Mountain Lite 32L",
    category: "backpacks",
    size: "32l",
    segment: "outdoor",
    price: 99,
    originalPrice: 129,
    short: "Outdoor-ready backpack with rain cover.",
    description:
      "Lightweight trekking pack with ergonomic support and multi-zone storage.",
    imageFront: "linear-gradient(145deg, #5f6b58, #293126)",
    imageBack: "linear-gradient(145deg, #7d8a76, #465043)"
  },
  {
    id: "backpack-campus-pro",
    name: "Campus Pro Kids",
    category: "backpacks",
    size: "s",
    segment: "children",
    price: 99,
    short: "Everyday kids backpack with organized front station.",
    description:
      "Perfect for school use, with tablet sleeve and side bottle pockets.",
    imageFront: "linear-gradient(145deg, #78533f, #412a1e)",
    imageBack: "linear-gradient(145deg, #9b735b, #5a3d2e)"
  }
];

export const formatPrice = (price) => `${Number(price).toFixed(2)} BGN`;

export const discountPercent = (product) => {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
};

export const toBackground = (value) => {
  if (!value) return "linear-gradient(145deg, #e4d2be, #f6eee6)";
  if (value.includes("gradient(") || value.startsWith("#")) return value;
  return `url("${value}") center/cover no-repeat`;
};

export const byId = (id) => products.find((item) => item.id === id);
