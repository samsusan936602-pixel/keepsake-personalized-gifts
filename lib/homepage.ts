type GiftProduct = {
  categorySlug: string;
  images: string[];
};

const giftPathDefinitions = [
  { slug: "custom-jewelry", label: "For her", alt: "Personalized custom jewelry" },
  { slug: "accessories", label: "For him", alt: "Monogrammed accessories" },
  { slug: "home-decor", label: "For home", alt: "Custom home decor" },
  { slug: "photo-gifts", label: "For the story", alt: "Personalized photo gifts" },
] as const;

export function getGiftPaths(products: GiftProduct[]) {
  return giftPathDefinitions.map((definition) => ({
    ...definition,
    image: products.find((product) => product.categorySlug === definition.slug)?.images[0] ?? "",
  }));
}
