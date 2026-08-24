import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function WarrantyPage() {
  const sections = [
    { title: "Warranty Coverage", body: `${siteConfig.legal.companyName} warrants that our products are free from manufacturing defects in materials and workmanship for a period of 1 year from the date of purchase.` },
    { title: "What Is Covered", body: "Manufacturing defects including: loose or broken clasps, engravings that are incorrect due to our error, stones that fall out due to setting defects, and leather stitching that unravels under normal use." },
    { title: "What Is Not Covered", body: "Normal wear and tear, tarnishing of metals, scratches from daily use, damage from improper care, water damage, damage from chemicals or perfumes, modifications made by third parties, and items purchased from unauthorized sellers." },
    { title: "How to File a Claim", body: `Contact us at ${siteConfig.email} with your order number, a description of the defect, and photos. We will assess the claim and provide instructions for sending the item for inspection.` },
    { title: "Repair or Replacement", body: "If a manufacturing defect is confirmed, we will repair or replace the item at no cost. If the exact item is no longer available, we will offer a comparable replacement or a full refund." },
    { title: "Warranty Transferability", body: "This warranty is non-transferable and applies only to the original purchaser. Proof of purchase (order number or receipt) is required for all warranty claims." },
    { title: "Paid Repairs", body: "For damage not covered under warranty, we offer paid repair services. Contact us for a quote. Repair costs vary depending on the item and extent of damage." },
    { title: "Extended Warranty", body: "A 90-day extended warranty can be purchased at checkout for an additional 10% of the product price, extending total coverage to 15 months from the date of purchase." },
    { title: "Shipping for Warranty Claims", body: "The customer is responsible for shipping the item to us. We cover return shipping for approved warranty claims." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Returns Policy, Refund Policy, Care Guide.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Warranty Policy</h1>
        <p className="text-sm text-[var(--text-muted)] mb-12">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </RevealOnScroll>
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