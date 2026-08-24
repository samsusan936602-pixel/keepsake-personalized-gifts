"use client";
import { Suspense, useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { products as allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [activeCat, setActiveCat] = useState("");
  const [query, setQuery] = useState(q);

  useEffect(() => { setQuery(q); }, [q]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    let list = allProducts.filter(p => {
      const haystack = [p.title, p.description, p.category, p.categorySlug, ...(p.tags || [])].join(" ").toLowerCase();
      return query.toLowerCase().split(/\s+/).every(word => haystack.includes(word));
    });
    if (activeCat) list = list.filter(p => p.categorySlug === activeCat);
    return list;
  }, [query, activeCat]);

  return (
    <main className="min-h-screen mx-auto max-w-[1400px] px-4 lg:px-8 py-12">
      <h1 className="font-display text-3xl lg:text-4xl font-bold text-[var(--text)] mb-2">Search</h1>
      <p className="text-[var(--text-secondary)] mb-6">{results.length} {results.length === 1 ? "result" : "results"} for "{query}"</p>
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setActiveCat("")} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${!activeCat ? "btn-primary" : "btn-ghost"}`}>All</button>
        {categories.map((cat) => (
          <button key={cat.slug} onClick={() => setActiveCat(cat.slug)} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeCat === cat.slug ? "btn-primary" : "btn-ghost"}`}>{cat.name}</button>
        ))}
      </div>
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-lg text-[var(--text-secondary)]">No products found. Try a different search term.</p>
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1400px] px-4 py-20"><div className="h-96 skeleton-shimmer rounded-lg" /></div>}>
      <SearchContent />
    </Suspense>
  );
}