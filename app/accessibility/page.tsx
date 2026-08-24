import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function AccessibilityPage() {
  const sections = [
    { title: "Our Commitment", body: `${siteConfig.legal.companyName} is committed to making our website accessible to all users, including those with disabilities. We aim to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.` },
    { title: "Accessibility Features", body: "Our website includes: semantic HTML structure, keyboard navigation support, alt text for images, sufficient color contrast, and form labels. We use ARIA attributes where appropriate." },
    { title: "Known Limitations", body: "Some third-party content (such as product images from suppliers) may not have complete alt text. Some interactive elements may have limited keyboard support on older browsers. We are working to address these issues." },
    { title: "Assistive Technology", body: "We aim to support common screen readers (NVDA, VoiceOver) and keyboard-only navigation. If you encounter issues with assistive technology, please let us know." },
    { title: "Feedback", body: `If you encounter an accessibility barrier, contact us at ${siteConfig.email}. We will work to resolve the issue as quickly as possible.` },
    { title: "Third-Party Content", body: "Some content on our site is provided by third parties (e.g., product reviews, payment forms). We cannot guarantee the accessibility of third-party content but encourage our partners to meet WCAG standards." },
    { title: "Contact Us", body: `${siteConfig.legal.companyName}\n${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}\nEmail: ${siteConfig.email}\nPhone: ${siteConfig.phone}` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Accessibility Statement</h1>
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
