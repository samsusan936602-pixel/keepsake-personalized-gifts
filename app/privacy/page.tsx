import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  const sections = [
    { title: "Information We Collect", body: "We collect information you provide directly to us: name, email, shipping address, phone number, and payment information when you place an order. We also collect information automatically: IP address, browser type, pages visited, and order history through cookies and similar technologies." },
    { title: "How We Use Your Information", body: "We use your information to process and ship orders, communicate about your order status, personalize your shopping experience, send marketing emails (with your consent), prevent fraud, and comply with legal obligations. We do not sell your personal information to third parties." },
    { title: "Cookies and Tracking Technologies", body: "We use necessary cookies to maintain your shopping cart and browsing session. We do not use tracking or analytics cookies at this time. For more details, see our Cookie Policy at /cookie-policy." },
    { title: "Information Sharing", body: "We share your information with trusted third-party service providers who help us operate our business: payment processors, shipping carriers, and email service providers. These providers are contractually obligated to protect your data and use it only for the services they provide to us." },
    { title: "Third-Party Processors", body: "Our third-party processors include: Stripe or PayPal (payment processing), USPS, FedEx, or UPS (shipping), and email service providers. Each processor is governed by a Data Processing Agreement and is limited to accessing only the data necessary to perform their services." },
    { title: "Data Security", body: "We implement reasonable technical and organizational measures to protect your data: encrypted connections (TLS/SSL), secure data storage, access controls, and regular security reviews. However, no method of transmission or storage is 100% secure." },
    { title: "Data Breach Response", body: "In the event of a data breach affecting your personal information, we will notify affected users within 72 hours of discovery, assess the scope and impact, take steps to contain the breach, and notify applicable regulatory authorities as required by law." },
    { title: "CCPA and CPRA Rights", body: "California residents have the right to: know what personal information is collected, request deletion of personal information, opt out of the sale or sharing of personal information, request correction of inaccurate information, and limit use of sensitive personal information. To exercise these rights, contact us at " + siteConfig.email + ". See our Do Not Sell My Info link below." },
    { title: "Other State Privacy Laws", body: "Residents of Virginia (VCDPA), Colorado (CPA), Connecticut (CTDPA), and Utah (UCPA) have similar rights to California residents regarding access, deletion, and opt-out of data processing. Contact us to exercise these rights." },
    { title: "Children's Privacy (COPPA)", body: "Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, contact us immediately at " + siteConfig.email + " and we will delete it." },
    { title: "CAN-SPAM Compliance", body: "We comply with the CAN-SPAM Act. Marketing emails include a clear unsubscribe link and our physical mailing address. You can unsubscribe at any time by clicking the link in any marketing email or contacting us at " + siteConfig.email + "." },
    { title: "Data Retention", body: "We retain customer order data for 7 years for tax and legal compliance purposes. Marketing preferences are retained until you unsubscribe. Account data is retained until you request deletion. Payment information is not stored on our servers — it is handled entirely by our payment processors." },
    { title: "International Users", body: "We currently ship only within the United States and do not intentionally target users outside the US. If you access our site from outside the US, your information is still subject to US privacy laws." },
    { title: "Do Not Track Signals", body: "We do not currently respond to Do Not Track (DNT) signals from your browser. We use only necessary cookies and do not engage in cross-site tracking." },
    { title: "Changes to This Policy", body: "We may update this Privacy Policy from time to time. Material changes will be communicated via email or a prominent notice on our website. Continued use of our service after changes constitutes acceptance of the updated policy." },
    { title: "Contact Us", body: `If you have questions about this Privacy Policy, contact us at:\n${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Terms of Service, Cookie Policy, Prop 65 Warning.` },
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
          <strong className="text-[var(--text)]">Do Not Sell My Personal Information:</strong> Under CCPA, you have the right to opt out of the sale of your personal information. We do not sell your data. To exercise any CCPA rights, email {siteConfig.email}.
        </p>
      </div>
    </main>
  );
}