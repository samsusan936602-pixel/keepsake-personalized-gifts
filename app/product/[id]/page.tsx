"use client";
import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api/client';
import { Product } from '@/lib/api/types';
import { useCart } from '@/lib/store/cart';
import { useUI } from '@/lib/store/ui';
import { formatUSD } from '@/lib/format';
import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [showStickyBar, setShowStickyBar] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const setCart = useUI((s) => s.setCart);

  useEffect(() => {
    if (params.id) {
      api.getProduct(params.id as string).then((p) => {
        setProduct(p);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [params.id]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (detailsRef.current) observer.observe(detailsRef.current);
    return () => observer.disconnect();
  }, [product]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  }, []);

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-20 text-center opacity-50">Loading...</div>;
  if (!product) notFound();

  const availableIdx = product.variants.findIndex(v => v.available);
  const variantIdx = selectedVariant >= 0 && product.variants[selectedVariant]?.available ? selectedVariant : (availableIdx >= 0 ? availableIdx : 0);
  const variant = product.variants[variantIdx];
  const variantAvailable = variant?.available !== false;
  const images = product.images.length > 0 ? product.images : ['/images/placeholder.png'];

  const productJsonLd = {
    "@context": "https://schema.org", "@type": "Product",
    "name": product.title, "description": product.description, "image": product.images, "sku": product.id,
    "offers": { "@type": "Offer", "price": variant?.price || product.price, "priceCurrency": "USD",
      "availability": variantAvailable ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <nav className="mb-4 text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-[var(--accent)]">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--text-secondary)]">{product.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          <div className="flex gap-2 md:flex-col overflow-x-auto md:overflow-y-auto md:max-h-[600px]">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)} className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all"
                style={{ borderColor: i === activeImage ? 'var(--accent)' : 'var(--border)' }}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-2xl cursor-crosshair" style={{ background: 'var(--surface)' }}
            onMouseEnter={() => setZooming(true)} onMouseLeave={() => setZooming(false)} onMouseMove={handleMouseMove}>
            <img src={images[activeImage]} alt={product.title} className="w-full aspect-square object-cover transition-transform duration-200"
              style={zooming ? { transform: 'scale(2)', transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}} fetchPriority="high" />
            <div className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-xs" style={{ background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
              {activeImage + 1} / {images.length}
            </div>
          </div>
        </div>

        <div ref={detailsRef} className="flex flex-col">
          <div className="md:sticky md:top-24">
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-[var(--text)]">{product.title}</h1>
            {(product as any).sku && <p className="mt-1 text-xs text-[var(--text-muted)] font-body tracking-wide">SKU: {(product as any).sku}</p>}
            <div className="mt-2 flex items-center gap-3">
              {product.reviewCount > 0 && product.reviews && product.reviews.length > 0 ? (
                <>
                  <div className="flex items-center gap-1 text-sm text-[var(--accent)]">{'★'.repeat(Math.round(product.rating))}</div>
                  <span className="text-xs text-[var(--text-muted)]">({product.reviewCount} reviews)</span>
                </>
              ) : (
                <span className="text-xs text-[var(--text-muted)] italic">New arrival</span>
              )}
            </div>

            <div className="mt-4 text-3xl font-bold text-[var(--accent)]">{formatUSD(variant?.price || product.price)}</div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{product.description}</p>

            {product.variants.length > 1 && (
              <div className="mt-6">
                <div className="text-sm font-medium mb-3 text-[var(--text)]">
                  {product.variants[0]?.title?.includes('/') ? product.variants[0].title.split('/')[0].trim() : 'Options'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button key={v.id} onClick={() => { setSelectedVariant(i); setActiveImage(0); }}
                      className="rounded-lg border px-4 py-2 text-sm transition-all"
                      style={{ borderColor: i === variantIdx ? 'var(--accent)' : 'var(--border)', background: i === variantIdx ? 'var(--accent)' : 'transparent',
                        color: i === variantIdx ? '#fff' : 'var(--text)', opacity: v.available ? 1 : 0.4 }}
                      disabled={!v.available}>
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-lg border" style={{ borderColor: 'var(--border)' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-sm hover:opacity-70">-</button>
                <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-sm hover:opacity-70">+</button>
              </div>
              <button
                onClick={() => {
                  if (!variantAvailable) return;
                  add({ productId: product.id, title: product.title, price: variant?.price || product.price,
                    image: images[0], qty, variant: variant?.title || 'One Size' });
                  setCart(true);
                }}
                disabled={!variantAvailable}
                className="flex-1 rounded-lg py-3.5 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'var(--accent)', color: '#fff' }}>
                {variantAvailable ? 'Add to Cart' : 'Sold Out'}
              </button>
            </div>

            <div className="mt-4 rounded-lg p-4 text-xs space-y-2" style={{ background: 'var(--surface-elevated)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">✓</span>
                <span>Personalized and made to order</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">✓</span>
                <span>Ships in 3-5 business days from New York</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">✓</span>
                <span><strong>{siteConfig.returnsWindowDays}-day</strong> return window (see <Link href="/returns" className="text-[var(--accent)] link-underline">policy</Link>)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <Reveal>
          <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="font-display text-lg font-semibold mb-4 text-[var(--text)]">Product Details</h2>
            <dl className="space-y-3 text-sm">
              {Object.entries(product.specs || {}).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="text-[var(--text-muted)]">{k}</dt><dd className="font-medium text-[var(--text)]">{v}</dd>
                </div>
              ))}
                {product.materials?.length > 0 && (
                <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <dt className="text-[var(--text-muted)]">Materials</dt><dd className="font-medium text-[var(--text)]">{product.materials.join(', ')}</dd>
                </div>
              )}
              <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                <dt className="text-[var(--text-muted)]">SKU</dt><dd className="font-medium text-[var(--text)]">{(product as any).sku || 'N/A'}</dd>
              </div>
              <div className="flex justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                <dt className="text-[var(--text-muted)]">Shipping</dt><dd className="font-medium text-[var(--text)]">{product.shippingInfo}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--text-muted)]">Returns</dt><dd className="font-medium text-[var(--text)]">{product.returnsInfo}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="font-display text-lg font-semibold mb-4 text-[var(--text)]">Customer Reviews</h2>
            {product.reviewCount > 0 && product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-4 text-sm">
                {product.reviews.slice(0, 5).map((review) => (
                  <div key={review.id} className="p-3 rounded-lg" style={{ background: 'var(--surface-elevated)' }}>
                    <div className="font-medium text-[var(--text)]">{review.title}</div>
                    <p className="mt-1 text-[var(--text-secondary)]">{review.body}</p>
                    <div className="mt-2 text-xs text-[var(--text-muted)]">— {review.author}{review.verified ? ' · Verified Buyer' : ''}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">No reviews yet. Be the first to share your experience.</p>
            )}
          </div>
        </Reveal>
      </div>

      {showStickyBar && variantAvailable && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 py-3 glass" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate text-[var(--text)]">{product.title}</div>
              <div className="text-sm font-bold text-[var(--accent)]">{formatUSD(variant?.price || product.price)}</div>
            </div>
            <button onClick={() => {
              add({ productId: product.id, title: product.title, price: variant?.price || product.price,
                image: images[0], qty: 1, variant: variant?.title || 'One Size' }); setCart(true);
            }} className="shrink-0 rounded-lg px-5 py-2.5 text-sm font-semibold" style={{ background: 'var(--accent)', color: '#fff' }}>
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}