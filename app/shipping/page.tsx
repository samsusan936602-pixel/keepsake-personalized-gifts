import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function ShippingPage() {
  const sections = [
    { title: "Shipping Destinations", body: "We ship to all 50 United States, including Alaska, Hawaii, PO Boxes, and APO/FPO military addresses. We do not currently ship internationally or to US territories outside the 50 states." },
    { title: "Processing Time", body: "Personalized items are made to order and require 3-5 business days for crafting before shipping. Non-personalized items ship within 1-2 business days. Rush processing is available at checkout for an additional fee." },
    { title: "Shipping Rates", body: `Standard shipping: $${siteConfig.shipping.standardRate} (free on orders over $${siteConfig.shipping.freeThreshold}). Expedited shipping (1-3 business days): $${siteConfig.shipping.expeditedRate}. Overnight shipping (next business day if ordered before 12pm ET): $${siteConfig.shipping.overnightRate}.` },
    { title: "PO Box and APO/FPO Addresses", body: "We ship to PO Boxes via USPS. APO/FPO military addresses are shipped via USPS Priority Mail. Allow additional 2-5 business days for delivery to APO/FPO addresses." },
    { title: "Alaska and Hawaii Shipments", body: "Orders to Alaska and Hawaii may incur an additional $5.00 shipping surcharge for standard shipping and $10.00 for expedited. Delivery may take 5-10 business days for standard shipping." },
    { title: "Order Tracking", body: "Once your order ships, you will receive a tracking number via email. You can track your package on the carrier's website. Tracking may take 24 hours to update after shipment." },
    { title: "Customs and Duties", body: "We do not ship internationally. For domestic orders, no customs duties apply. State and local taxes are calculated at checkout based on your shipping address." },
    { title: "Delivery Delays", body: "We are not responsible for delivery delays caused by carriers, weather, natural disasters, holidays, or other events beyond our control. If your package is significantly delayed, contact us and we will work with the carrier to locate it." },
    { title: "Lost or Stolen Packages", body: "If your package is marked as delivered but you have not received it, check with neighbors and building management first. If the package is still missing, contact us within 5 business days. We will file a claim with the carrier and work to resolve the issue." },
    { title: "Damaged Packages", body: "If your package arrives damaged, contact us within 48 hours with photos of the damage. We will arrange a replacement or refund. Keep all packaging materials for the carrier's inspection." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Returns Policy, Refund Policy, Terms of Service.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Shipping Policy</h1>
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