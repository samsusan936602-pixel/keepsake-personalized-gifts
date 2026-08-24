import { NextResponse } from 'next/server';
import { categories } from '@/config/site';
import { products } from '@/lib/data/products';

export async function GET() {
  const catMap = categories.map(cat => {
    const count = products.filter(p => p.categorySlug === cat.slug).length;
    return { slug: cat.slug, name: cat.name, count };
  });
  return NextResponse.json({ categories: catMap });
}