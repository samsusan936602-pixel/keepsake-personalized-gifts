import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <RevealOnScroll>
            <h1 className="font-display text-5xl font-bold text-[var(--text)] mb-6">About Keepsake</h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              Keepsake is a personalized gift company based in New York. We believe that the best gifts carry personal meaning — a name engraved on a pendant, a photo pressed onto archival paper, a monogram stamped into leather.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              Every order is personalized by our team. We work with sterling silver, gold vermeil, full-grain leather, and archival-grade materials. Our process is simple: you personalize, we craft, and your gift ships within 3-5 business days.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-12">
              We don't outsource. Every engraving, every print, every monogram is handled in-house to ensure quality. If something isn't right, we'll make it right — that's our commitment.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="grid grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">3-5</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Business days to ship</p>
              </div>
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">6</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Gift categories</p>
              </div>
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">100%</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Personalized in-house</p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="rounded-lg p-8" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-display text-2xl font-semibold text-[var(--text)] mb-4">Our Commitment</h2>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> Every product is personalized and made to order — no drop-shipping</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> Quality materials: sterling silver, gold vermeil, full-grain leather, archival paper</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> {siteConfig.returnsWindowDays}-day return window on non-personalized items</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> Ships from {siteConfig.address.city}, {siteConfig.address.state}</li>
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}
