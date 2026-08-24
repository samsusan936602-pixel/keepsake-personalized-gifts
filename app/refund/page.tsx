import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function RefundPage() {
  const sections = [
    { title: "Refund Eligibility", body: `Refunds are available for non-personalized items returned within ${siteConfig.returnsWindowDays} days of delivery, and for defective or incorrect items regardless of personalization. Items must be in original condition with all packaging.` },
    { title: "Refund Method", body: "Refunds are issued to the original payment method used for the purchase. If you paid by credit card, the refund will appear on your card within 5-10 business days. PayPal refunds appear within 3-5 business days." },
    { title: "Partial Refunds", body: "Partial refunds may be issued for items returned with minor wear, missing accessories, or damaged packaging. The partial refund amount is determined on a case-by-case basis." },
    { title: "Exchange Price Difference", body: "If you exchange an item for a different product and the new item costs more, you pay the difference. If the new item costs less, we refund the difference to your original payment method." },
    { title: "Order Cancellation", body: "Orders can be cancelled within 2 hours of placement for a full refund. After 2 hours, personalized items enter production and cannot be cancelled. Non-personalized items can be cancelled before shipping." },
    { title: "Processing Time", body: "Refunds are processed within 5 business days of receiving the returned item. You will receive an email confirmation when the refund is issued." },
    { title: "Shipping Costs", body: "Original shipping costs are non-refundable. Return shipping costs ($7.95) are deducted from your refund for non-personalized returns. We cover return shipping for defective items." },
    { title: "Non-Refundable Items", body: "Personalized items (unless defective), gift wrapping fees, rush processing fees, and items returned after the return window are non-refundable." },
    { title: "Chargebacks", body: `If you believe a charge is unauthorized or incorrect, contact us at ${siteConfig.email} before initiating a chargeback with your bank. We will work to resolve the issue promptly.` },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Returns Policy, Shipping Policy, Terms of Service.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Refund Policy</h1>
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