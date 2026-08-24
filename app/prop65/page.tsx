import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function Prop65Page() {
  const sections = [
    { title: "Proposition 65 Warning", body: "California's Proposition 65 requires businesses to provide warnings about exposure to chemicals that cause cancer, birth defects, or other reproductive harm." },
    { title: "Chemicals of Concern", body: "Some of our products may contain trace amounts of lead, cadmium, or nickel — particularly metal jewelry components, enamel decorations, and ceramic drinkware. These elements are common in manufactured goods but may expose California residents to chemicals listed under Proposition 65." },
    { title: "Metal-Containing Jewelry", body: "Sterling silver, gold vermeil, and base metal components may contain trace amounts of lead. While our products comply with federal safety standards, California's Prop 65 sets stricter thresholds. Some metal jewelry products may require a warning under Prop 65." },
    { title: "Ceramic and Glass Products", body: "Decorated ceramic mugs, glasses, and drinkware may contain trace amounts of lead or cadmium in the glaze or decoration. Our suppliers comply with FDA standards for food-contact surfaces." },
    { title: "Leather Products", body: "Leather goods may contain trace amounts of chromium from the tanning process. California residents should be aware of this exposure under Prop 65." },
    { title: "Safe Handling", body: "Wash hands after handling jewelry or leather products. Do not allow children to chew on or mouth jewelry, keychains, or accessories. Use ceramic and glass products for their intended purpose." },
    { title: "More Information", body: "For more information about Proposition 65, visit the California Office of Environmental Health Hazard Assessment (OEHHA) at www.p65warnings.ca.gov." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Proposition 65 Warning</h1>
        <p className="text-sm text-[var(--text-muted)] mb-12">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </RevealOnScroll>
      <div className="rounded-lg p-6 mb-8" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="text-sm font-medium text-[var(--text)]">
          WARNING: This product can expose you to chemicals including lead and cadmium, which are known to the State of California to cause cancer and birth defects or other reproductive harm. For more information, visit www.p65warnings.ca.gov.
        </p>
      </div>
      <div className="prose-legal">
        {sections.map((s, i) => (
          <RevealOnScroll key={i} delay={Math.min(i * 0.02, 0.2)}>
            <section>
              <h2>{i + 1}. {s.title}</h2>
              <p style={{ whiteSpace: 'pre-line' }}>{s.body}</p>
            </section>
          </RevealOnScroll>
        ))}
      </div>
    </main>
  );
}