import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function ReturnsPage() {
  const sections = [
    { title: "Return Window", body: `We offer a ${siteConfig.returnsWindowDays}-day return window from the delivery date for non-personalized items. Personalized items (engraved, monogrammed, or custom-printed) are non-returnable unless there is a defect or error on our part.` },
    { title: "Non-Returnable Items", body: "The following items cannot be returned: personalized or custom-made items (unless defective), items damaged by misuse or improper care, gift cards, and items returned after the return window." },
    { title: "Exchange Process", body: `To request an exchange for a non-personalized item, contact us at ${siteConfig.email} within ${siteConfig.returnsWindowDays} days of delivery. Provide your order number and the item you wish to exchange. We will provide instructions for returning the original item.` },
    { title: "Return Labels", body: "For non-personalized returns, we will provide a prepaid return shipping label. The cost of return shipping ($7.95) will be deducted from your refund. For defective items, we cover return shipping at no cost to you." },
    { title: "High-Value Orders", body: "Orders valued at $500 or more require signature confirmation on delivery and additional insurance. Returns for high-value orders must include the original packaging and all accessories." },
    { title: "Return Shipping Insurance", body: "We recommend insuring return packages valued over $100. We are not responsible for packages lost in transit back to us. Use a trackable shipping method for all returns." },
    { title: "Defective or Incorrect Items", body: `If you receive a defective item or an item that does not match your personalization request, contact us within 48 hours of delivery with a photo. We will remake the item at no cost or issue a full refund.` },
    { title: "Damaged Items", body: "If your item arrives damaged, contact us within 48 hours with photos of the damage and packaging. Keep all original packaging for carrier inspection. We will send a replacement or issue a refund." },
    { title: "Refund Processing", body: "Once we receive your return, we will inspect it and process your refund within 5 business days. Refunds are issued to the original payment method. See our Refund Policy for details." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Refund Policy, Shipping Policy, Warranty Policy.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Returns Policy</h1>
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