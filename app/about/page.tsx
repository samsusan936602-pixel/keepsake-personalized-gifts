import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <RevealOnScroll>
            <h1 className="font-display text-5xl font-bold text-[var(--text)] mb-6">About {siteConfig.name}</h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              {siteConfig.name} is operated by TREVON MERCHANTS LLC. We believe that the best gifts carry personal meaning — a name engraved on a pendant, a photo pressed onto archival paper, a monogram stamped into leather.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              Browse our catalog for gift ideas, product details, and available options. Contact support with questions about a particular item or personalization.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-12">
              Our support team can help you explore the catalog. Payments are temporarily unavailable, so checkout does not submit an order or collect card details.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="grid grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">Gifts</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">For personal milestones</p>
              </div>
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">6</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Gift categories</p>
              </div>
              <div className="text-center p-6 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-display text-3xl font-bold text-[var(--accent)]">Support</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">By email</p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="rounded-lg p-8" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-display text-2xl font-semibold text-[var(--text)] mb-4">Our Commitment</h2>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> Product-specific options are shown in the catalog</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> See individual product descriptions for materials and specifications</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)] mt-0.5">✓</span> {siteConfig.returnsWindowDays}-day return window on non-personalized items</li>
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}
