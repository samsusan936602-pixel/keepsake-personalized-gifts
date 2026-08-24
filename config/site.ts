export const siteConfig = {
  name: "Keepsake",
  tagline: "Personalized Gifts & Custom Items",
  description: "Thoughtfully personalized gifts for every milestone. Custom jewelry, engraved keepsakes, monogrammed accessories, and photo gifts made to last.",
  url: "https://keepsake.shop",
  email: "support@keepsake.shop",
  phone: "+1-800-555-0217",
  address: { street: "500 Madison Ave, Suite 12", city: "New York", state: "NY", zip: "10022", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Keepsake Co.", state: "New York", governingLaw: "State of New York, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "custom-jewelry", slug: "custom-jewelry", name: "Custom Jewelry", description: "Engraved rings, name necklaces, and personalized bracelets" },
  { id: "photo-gifts", slug: "photo-gifts", name: "Photo Gifts", description: "Custom photo prints, frames, and photo-based keepsakes" },
  { id: "drinkware", slug: "drinkware", name: "Personalized Drinkware", description: "Custom mugs, tumblers, water bottles, and wine glasses" },
  { id: "home-decor", slug: "home-decor", name: "Custom Home Decor", description: "Personalized signs, pillows, blankets, and wall art" },
  { id: "accessories", slug: "accessories", name: "Monogrammed Accessories", description: "Custom bags, wallets, keychains, and leather goods" },
  { id: "stationery", slug: "stationery", name: "Custom Stationery", description: "Personalized journals, notebooks, cards, and desk accessories" },
];

export const navLinks = [
  { label: "Gift Finder", href: "/#gift-finder", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
