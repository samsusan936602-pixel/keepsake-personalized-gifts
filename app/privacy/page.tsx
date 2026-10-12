import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  const sections = [
    {
        "title": "Current Storefront",
        "body": "You can browse products and prepare a cart. Checkout contact and shipping fields remain in browser memory during this visit; they are not sent to an order service. Payments and account registration are unavailable, and the site does not collect card details."
    },
    {
        "title": "Support Correspondence",
        "body": "If you email support, your message and contact details are processed to respond to your request. Hosting and email service providers process technical data needed to operate the website and deliver messages."
    },
    {
        "title": "Browser Storage",
        "body": "The site stores your cookie preference in local browser storage. Cart contents are stored locally on your device; checkout details are held only in browser memory. No analytics or advertising integration is enabled in this application."
    },
    {
        "title": "External Content",
        "body": "Product images may load from external image hosts. Those hosts receive the technical information required for your browser to request the image, such as your IP address."
    },
    {
        "title": "Your Information",
        "body": "You may contact support about access, correction, or deletion of information you have sent us. We do not sell personal information. Do not email payment card details or other sensitive financial information."
    },
    {
        "title": "Updates",
        "body": "This policy describes the current storefront. It will be updated when payment, account, or other data-processing features become available."
    }
];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Privacy Policy</h1>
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
        <p id="ccpa" className="mt-12 p-4 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)', fontSize: '0.875rem' }}>
          <strong className="text-[var(--text)]">Do Not Sell My Personal Information:</strong> We do not sell your data. For privacy requests, email {siteConfig.email}.
        </p>
      </div>
    </main>
  );
}