"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gift, RefreshCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Product } from "@/lib/api/types";
import { getGiftPaths } from "@/lib/homepage";

const giftGuides = [
  { index: "01", title: "Say it in a few words", text: "A well-chosen engraving makes an everyday piece feel distinctly theirs." },
  { index: "02", title: "Give a memory a place", text: "Photo keepsakes turn a familiar moment into something tangible." },
  { index: "03", title: "Make the useful personal", text: "A monogram gives daily essentials a quieter kind of meaning." },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?limit=250")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const featuredProducts = useMemo(
    () => products.filter((product) => product.variants.some((variant) => variant.available)).slice(0, 4),
    [products],
  );
  const giftPaths = useMemo(() => getGiftPaths(products), [products]);
  const storyImage = giftPaths.find((path) => path.slug === "photo-gifts")?.image || featuredProducts[0]?.images[0];

  return (
    <main className="min-h-screen overflow-hidden">
      <section id="gift-finder" className="gift-hero relative">
        <aside aria-hidden="true" className="gift-index hidden xl:flex">
          {["01", "02", "03", "04", "05"].map((number) => <span key={number}>{number}</span>)}
          <small>The Keepsake Guide</small>
        </aside>
        <div className="max-w-[1400px] mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <RevealOnScroll>
            <p className="eyebrow">Personalized gifts, made meaningful</p>
            <h1 className="gift-question mt-5">What do you want them<br className="hidden lg:block" /> to <em>feel?</em></h1>
          </RevealOnScroll>

          <div className="gift-paths mt-11 lg:mt-16">
            {giftPaths.map((path, index) => (
              <RevealOnScroll key={path.slug} delay={index * 0.08}>
                <Link href={`/shop?cat=${path.slug}`} className={`gift-path gift-path-${index + 1} group`}>
                  {path.image && <img src={path.image} alt={path.alt} className="gift-path-image" loading={index > 1 ? "lazy" : "eager"} />}
                  <span className="gift-path-label"><span>{path.label}</span><ArrowRight size={17} strokeWidth={1.5} /></span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-7 md:flex-row md:items-end">
            <Link href="/shop" className="btn-primary flex items-center gap-3 px-7 py-4 text-xs uppercase tracking-[0.14em]">
              Build a gift around a moment <ArrowRight size={16} />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">Personalized after you choose. Shipping within the United States.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface)] py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <p className="eyebrow">A different way to browse</p>
            <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <h2 className="gift-bridge">By <em>feeling</em>, not by filter.</h2>
              <Link href="/shop" className="link-underline flex w-fit items-center gap-2 text-sm font-medium text-[var(--accent)]">Explore every keepsake <ArrowRight size={14} /></Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="border-b border-[var(--border)] bg-[var(--surface-elevated)]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
            { icon: ShieldCheck, title: "Secure Checkout", desc: "Your data protected" },
            { icon: RefreshCw, title: "7-Day Returns", desc: "See our return policy" },
            { icon: Gift, title: "Made to Order", desc: "Crafted in 3–5 business days" },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 border-r border-[var(--border)] px-4 py-6 last:border-r-0 lg:px-8">
              <item.icon size={19} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[var(--accent)]" />
              <div><p className="text-sm font-semibold text-[var(--text)]">{item.title}</p><p className="mt-1 text-xs text-[var(--text-muted)]">{item.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--bg-secondary)] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex items-end justify-between gap-6 border-b border-[var(--border)] pb-7">
              <div><p className="eyebrow">Ready to make it theirs</p><h2 className="mt-3 font-display text-4xl leading-none text-[var(--text)] lg:text-6xl">Keepsakes to make<br className="hidden sm:block" /> your own.</h2></div>
              <Link href="/shop" className="hidden sm:flex link-underline items-center gap-2 text-sm font-medium text-[var(--accent)]">Shop all <ArrowRight size={14} /></Link>
            </div>
          </RevealOnScroll>
          {loading ? (
            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-96 skeleton-shimmer" />)}</div>
          ) : (
            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{featuredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          )}
          <Link href="/shop" className="btn-ghost mt-8 block w-fit px-7 py-3 text-xs uppercase tracking-[0.14em] sm:hidden">Shop all gifts</Link>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll><div className="max-w-2xl"><p className="eyebrow">Thoughtful, made practical</p><h2 className="mt-3 font-display text-4xl leading-none text-[var(--text)] lg:text-6xl">A little guidance<br />for the giving part.</h2></div></RevealOnScroll>
          <div className="mt-14 grid border-t border-[var(--border)] md:grid-cols-3">
            {giftGuides.map((guide, index) => (
              <RevealOnScroll key={guide.index} delay={index * 0.08}>
                <Link href="/faq" className="guide-row group block border-b border-[var(--border)] py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                  <p className="text-xs tracking-[0.16em] text-[var(--accent-soft)]">{guide.index}</p>
                  <h3 className="mt-12 font-display text-2xl text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">{guide.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">{guide.text}</p>
                  <span className="mt-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.13em] text-[var(--accent)]">Read the guide <ArrowRight size={14} /></span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section bg-[var(--accent)] text-white">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2">
          <div className="p-8 py-20 sm:p-14 lg:px-20 lg:py-28"><RevealOnScroll><p className="eyebrow text-[var(--accent-soft)]">Why Keepsake</p><h2 className="mt-4 font-display text-5xl leading-[.9] lg:text-7xl">Made to hold<br /><em className="font-normal text-[var(--accent-soft)]">onto</em> something.</h2><p className="mt-8 max-w-md text-sm leading-relaxed text-white/75">Personalization lets the things we use and give carry a little more of the person behind them. Explore materials, care, and the details that help a gift last.</p><Link href="/about" className="mt-10 inline-flex items-center gap-2 border-b border-white/60 pb-2 text-xs font-medium uppercase tracking-[0.15em]">About Keepsake <ArrowRight size={15} /></Link></RevealOnScroll></div>
          <RevealOnScroll delay={0.1}><div className="relative min-h-[26rem] bg-[var(--accent-hover)]">{storyImage && <img src={storyImage} alt="A personalized Keepsake gift" className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity opacity-75" />}</div></RevealOnScroll>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 lg:py-28">
        <div className="max-w-2xl mx-auto px-4 text-center sm:px-6"><RevealOnScroll><Sparkles size={30} strokeWidth={1.3} className="mx-auto text-[var(--accent)]" /><p className="eyebrow mt-6">Occasions, ideas, and new arrivals</p><h2 className="mt-3 font-display text-5xl leading-none text-[var(--text)] lg:text-6xl">Gift better.</h2><p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">A considered note, once in a while. No noise—just thoughtful gift ideas.</p><form onSubmit={(event) => event.preventDefault()} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"><input type="email" required placeholder="Your email" className="input-brand min-w-0 flex-1 py-3 text-sm" /><button type="submit" className="btn-primary px-6 py-3 text-xs uppercase tracking-[0.13em]">Subscribe</button></form><p className="mt-3 text-xs text-[var(--text-muted)]">By subscribing, you agree to our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p></RevealOnScroll></div>
      </section>
    </main>
  );
}
