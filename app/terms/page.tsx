import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function TermsPage() {
  const sections = [
    { title: "Acceptance of Terms", body: `By accessing or using ${siteConfig.name} (${siteConfig.url}), you agree to be bound by these Terms of Service. If you do not agree, do not use our website or services.` },
    { title: "Eligibility", body: "You must be at least 18 years old and legally able to enter into contracts to use our services. By placing an order, you represent that you meet these requirements." },
    { title: "Products and Pricing", body: "All products are personalized and made to order. Prices are listed in USD and are subject to change without notice. We reserve the right to refuse or cancel any order. Product images may vary slightly from the final personalized item." },
    { title: "Orders and Payment", body: "When you place an order, you authorize us to charge your payment method for the total amount including shipping and applicable taxes. Orders are confirmed upon payment authorization. Personalized items cannot be modified or cancelled after 2 hours from order placement." },
    { title: "Shipping", body: "We ship to all 50 US states. Standard shipping takes 2-6 business days after personalization (3-5 business days). Free shipping on orders over $" + siteConfig.shipping.freeThreshold + ". See our Shipping Policy for full details." },
    { title: "Returns and Refunds", body: `Non-personalized items may be returned within ${siteConfig.returnsWindowDays} days of delivery. Personalized items are non-returnable unless defective. See our Returns Policy and Refund Policy for full details.` },
    { title: "Warranty", body: "We warrant our products against manufacturing defects for 1 year from the date of purchase. This does not cover normal wear, misuse, or damage from improper care. See our Warranty Policy for details." },
    { title: "Intellectual Property", body: "All content on this website — including text, graphics, logos, designs, and software — is the property of " + siteConfig.legal.companyName + " and is protected by US intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent." },
    { title: "User Accounts", body: "You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. Notify us immediately of any unauthorized use." },
    { title: "User-Generated Content", body: "If you submit reviews, photos, or other content, you grant us a non-exclusive, royalty-free, worldwide license to use, reproduce, and display that content in connection with our services. You represent that you own or have rights to the content you submit." },
    { title: "Subscriptions", body: "Newsletter subscriptions can be cancelled at any time via the unsubscribe link in any email or by contacting us. No fees are associated with newsletter subscriptions." },
    { title: "Limitation of Liability", body: `To the maximum extent permitted by law, ${siteConfig.legal.companyName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, arising from your use of our products or services. Our total liability shall not exceed the amount you paid for the product(s) giving rise to the claim.` },
    { title: "Indemnification", body: "You agree to indemnify and hold harmless " + siteConfig.legal.companyName + " and its affiliates from any claims, damages, losses, or expenses (including attorney fees) arising from your use of our services, your violation of these Terms, or your infringement of any third-party rights." },
    { title: "Force Majeure", body: "We are not liable for any delay or failure to perform our obligations due to causes beyond our reasonable control, including natural disasters, pandemics, war, terrorism, labor disputes, government actions, or failures of third-party service providers." },
    { title: "Dispute Resolution and Arbitration", body: `Any dispute arising from these Terms or your use of our services shall be resolved through binding arbitration administered by JAMS in accordance with its Streamlined Arbitration Rules. The arbitration shall be conducted in ${siteConfig.address.city}, ${siteConfig.address.state}. The Federal Arbitration Act (FAA) governs this arbitration provision. You and we agree that each may bring claims against the other only in an individual capacity, and not as a plaintiff or class member in any purported class, collective, or representative proceeding. You may opt out of arbitration by sending written notice to ${siteConfig.email} within 30 days of your first purchase. The parties shall bear their own arbitration costs, except that we will pay the filing fee for claims seeking relief under $75,000. If any part of this arbitration provision is found unenforceable, the remainder shall remain in effect.` },
    { title: "Governing Law", body: `These Terms are governed by the laws of ${siteConfig.legal.governingLaw}, without regard to conflict of law principles. Any court proceedings (to the extent arbitration does not apply) shall be conducted in ${siteConfig.address.city}, ${siteConfig.address.state}.` },
    { title: "Privacy", body: `Our Privacy Policy (available at /privacy) is incorporated into these Terms by reference. Please review it to understand how we collect, use, and protect your information.` },
    { title: "California Consumer Rights", body: "California residents have specific rights under the CCPA and CPRA, including the right to know, delete, and opt out of the sale of personal information. See our Privacy Policy for details." },
    { title: "Modifications to Terms", body: "We may update these Terms at any time. Material changes will be posted on this page with an updated date. Continued use of our services after changes constitutes acceptance of the updated Terms." },
    { title: "Third-Party Links", body: "Our website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of third-party sites. Access them at your own risk." },
    { title: "Disclaimers", body: "Our products are provided 'as is' without warranties of any kind, either express or implied. We do not guarantee that our website will be error-free, uninterrupted, or secure. We do not warrant that personalized engravings or customizations will be free of minor variations." },
    { title: "Severability", body: "If any provision of these Terms is found to be unenforceable, the remaining provisions shall remain in full force and effect." },
    { title: "Entire Agreement", body: "These Terms, together with our Privacy Policy, Cookie Policy, Shipping Policy, Returns Policy, Refund Policy, and Warranty Policy, constitute the entire agreement between you and " + siteConfig.legal.companyName + "." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}\n\nSee also: Privacy Policy, Returns Policy, Refund Policy, Shipping Policy, Warranty Policy, Cookie Policy.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Terms of Service</h1>
        <p className="text-sm text-[var(--text-muted)] mb-12">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </RevealOnScroll>
      <div className="prose-legal">
        {sections.map((s, i) => (
          <RevealOnScroll key={i} delay={Math.min(i * 0.01, 0.15)}>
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
