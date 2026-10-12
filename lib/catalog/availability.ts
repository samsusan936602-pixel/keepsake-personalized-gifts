import type { Product, ProductVariant } from "@/lib/api/types";

type ProductVariantSource = Pick<Product, "id" | "price" | "variants">;

export function getPurchasableVariant(product: ProductVariantSource): ProductVariant {
  return product.variants.find((variant) => variant.available)
    ?? product.variants[0]
    ?? {
      id: `${product.id}-default`,
      title: "One Size",
      price: product.price,
      available: true,
    };
}
