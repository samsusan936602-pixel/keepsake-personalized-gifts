import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/config/site";
import ProductDetail from "@/components/product/ProductDetail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) return { title: "Product not found", robots: { index: false } };
  const url = `${siteConfig.url}/product/${encodeURIComponent(product.id)}`;
  return {
    title: `${product.title} | ${siteConfig.name}`,
    description: product.description,
    alternates: { canonical: url },
    openGraph: { title: product.title, description: product.description, url, images: product.images.slice(0, 1), type: "website" },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  return <ProductDetail key={product.id} product={product} />;
}
