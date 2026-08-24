"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";

interface Product { id: string; title: string; description?: string; price: number; compareAtPrice?: number; images: string[]; rating?: number; reviewCount?: number; badge?: string; variants?: { title: string; price?: number; available: boolean }[]; }

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);
  const { showToast } = useToast();
  const availableVariant = product.variants?.find(v => v.available);
  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (!availableVariant) return;
    add({ productId: product.id, title: product.title, price: product.price, image: product.images[0] || "", qty: 1, variant: availableVariant.title || "Default" });
    showToast(`Added ${product.title} to cart`);
    setCart(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }} className="h-full">
      <Link href={`/product/${product.id}`} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="card-brand group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-[var(--bg-secondary)] shrink-0">
          <img src={hovered && product.images[1] ? product.images[1] : product.images[0] || "/images/placeholder.png"} alt={product.title} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" loading="lazy" />
          {product.badge && <span className="absolute top-3 left-3 bg-[var(--accent)] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">{product.badge === "sale" && discount ? `-${discount}%` : product.badge}</span>}
          {!availableVariant && <span className="absolute top-3 right-3 bg-[var(--danger)] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">Sold Out</span>}
          <div className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300 ${hovered && availableVariant ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <button onClick={handleQuickAdd} className="btn-primary w-full py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"><ShoppingBag size={14} /> Quick Add</button>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center gap-1 mb-1.5 min-h-[18px]">
            {product.rating ? (
              <>
                <Star size={12} className="fill-[var(--accent)] text-[var(--accent)]" />
                <span className="text-xs text-[var(--text-secondary)]">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-[var(--text-secondary)] opacity-60">({product.reviewCount || 0})</span>
              </>
            ) : (
              <span className="text-xs text-[var(--text-muted)] italic">New</span>
            )}
          </div>
          <h3 className="text-sm font-medium text-[var(--text)] mb-1 line-clamp-2 min-h-[2.5rem] group-hover:text-[var(--accent)] transition-colors">{product.title}</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-3 line-clamp-2 min-h-[2rem]">{product.description || ""}</p>
          <div className="mt-auto flex items-center gap-2 pt-1">
            <span className="font-display text-lg text-[var(--text)]">{formatUSD(product.price)}</span>
            {product.compareAtPrice && <span className="text-xs text-[var(--text-secondary)] line-through opacity-60">{formatUSD(product.compareAtPrice)}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}