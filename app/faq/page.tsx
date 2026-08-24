"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

const faqData = [
  { cat: "Orders", items: [
    { q: "How long does personalization take?", a: "Most personalized orders are crafted and shipped within 3-5 business days. Complex custom pieces (like multi-line engravings or photo gifts) may take 5-7 business days. Rush processing is available at checkout for an additional fee." },
    { q: "Can I modify or cancel my order after placing it?", a: "Because each item is made to order, we can only accept modifications or cancellations within 2 hours of placing your order. Contact us immediately at " + siteConfig.email + " if you need to make changes." },
    { q: "Do you offer bulk or corporate gifting?", a: "Yes. For orders of 20+ items, contact us at " + siteConfig.email + " for volume pricing and custom options. We work with businesses for employee gifts, client appreciation, and event favors." },
  ]},
  { cat: "Shipping", items: [
    { q: "Where do you ship?", a: "We ship to all 50 United States, including APO/FPO military addresses and PO Boxes. We do not currently ship internationally." },
    { q: "How much does shipping cost?", a: "Standard shipping is " + siteConfig.shipping.standardRate + " and free on orders over $" + siteConfig.shipping.freeThreshold + ". Expedited shipping is " + siteConfig.shipping.expeditedRate + " and overnight is " + siteConfig.shipping.overnightRate + "." },
    { q: "How long does delivery take?", a: "Standard shipping takes 2-6 business days after your item is crafted (3-5 business days for personalization). Expedited shipping takes 1-3 business days. Overnight orders placed before 12pm ET ship the same business day if the item is in stock." },
  ]},
  { cat: "Returns & Exchanges", items: [
    { q: "What is your return policy?", a: "We offer a " + siteConfig.returnsWindowDays + "-day return window from the delivery date for non-personalized items. Personalized items are non-returnable unless there is a defect or error on our part. See our Returns page for full details." },
    { q: "What if my personalized item has an error?", a: "If we made an error in engraving, monogramming, or customization, we will remake the item at no cost to you. Contact us within 48 hours of receiving the item with a photo of the error." },
    { q: "Can I exchange an item for a different size?", a: "Non-personalized items can be exchanged within " + siteConfig.returnsWindowDays + " days. Personalized items cannot be exchanged unless there is a manufacturing defect." },
  ]},
  { cat: "Personalization", items: [
    { q: "What text can I engrave?", a: "Most items support 1-3 lines of text with 15-20 characters per line. Special characters and emojis are not supported on all items — check the product page for specific engraving guidelines." },
    { q: "Can I see a preview of my personalization?", a: "Some products offer a live preview during customization. For products without a preview, our team will send a proof via email within 24 hours of your order for approval before crafting." },
    { q: "Do you offer gift wrapping?", a: "Yes, gift wrapping is available for $5 per item. Each wrapped gift includes a personalized note card. Select gift wrapping at checkout." },
  ]},
  { cat: "Product Care", items: [
    { q: "How do I care for personalized jewelry?", a: "Avoid exposure to water, perfumes, and chemicals. Clean with a soft cloth. Store in a dry place. See our Care Guide for detailed instructions by material type." },
    { q: "Will the engraving fade over time?", a: "Our engravings are permanently etched or stamped into the material. With proper care, they will last as long as the piece itself. Gold vermeil items may experience natural tarnishing over time." },
  ]},
  { cat: "Account & Privacy", items: [
    { q: "Do I need an account to order?", a: "No, you can check out as a guest. Creating an account allows you to track orders, save personalization preferences, and speed up future checkouts." },
    { q: "How do you use my personal data?", a: "We use your data solely to process orders, communicate about your order, and improve our services. We do not sell your data. See our Privacy Policy for full details." },
    { q: "How do I unsubscribe from emails?", a: "Click the unsubscribe link in any marketing email, or contact us at " + siteConfig.email + ". Order confirmation and shipping emails are transactional and cannot be unsubscribed." },
  ]},
];

export default function FAQPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const cats = ["All", ...faqData.map(f => f.cat)];
  const allFaqs = activeCat === "All" ? faqData.flatMap(f => f.items.map(i => ({...i, cat: f.cat}))) : faqData.find(f => f.cat === activeCat)?.items.map(i => ({...i, cat: activeCat})) || [];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Frequently Asked Questions</h1>
        <p className="text-[var(--text-secondary)] mb-8">Find answers to common questions about orders, shipping, returns, and personalization.</p>
      </RevealOnScroll>
      <div className="flex flex-wrap gap-2 mb-8">
        {cats.map((cat) => (
          <button key={cat} onClick={() => { setActiveCat(cat); setOpenIdx(null); }} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeCat === cat ? "btn-primary" : "btn-ghost"}`}>{cat}</button>
        ))}
      </div>
      <div className="space-y-3">
        {allFaqs.map((faq, i) => (
          <RevealOnScroll key={i} delay={Math.min(i * 0.03, 0.3)}>
            <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
                <span className="text-sm font-medium text-[var(--text)]">{faq.q}</span>
                <ChevronDown size={18} className={`text-[var(--text-muted)] transition-transform flex-shrink-0 ml-4 ${openIdx === i ? "rotate-180" : ""}`} />
              </button>
              {openIdx === i && (
                <div className="px-4 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</div>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>
      <div className="mt-12 rounded-lg p-6 text-center" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="text-sm text-[var(--text-secondary)] mb-3">Still have questions?</p>
        <a href="/contact" className="btn-primary px-6 py-3 rounded-lg text-sm uppercase tracking-wider inline-block">Contact Us</a>
      </div>
    </main>
  );
}