import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function CookiePolicyPage() {
  const sections = [
    { title: "What Are Cookies", body: "Cookies are small text files stored on your device when you visit a website. They help maintain your session, remember preferences, and enable essential functionality." },
    { title: "Types of Cookies We Use", body: "This application stores your cookie preference in browser local storage. Cart contents are stored locally on your device and checkout fields remain in browser memory; account sign-in is unavailable." },
    { title: "Necessary Cookies", body: "The cookie preference is stored locally on your device. The application does not set cart_id or auth_token cookies. Infrastructure providers may use technical cookies required to serve the site." },
    { title: "Analytics Cookies", body: "We do not currently use analytics cookies. If we add analytics in the future, we will update this policy and provide an opt-in consent mechanism before enabling them." },
    { title: "Future Tracking", body: "If we implement tracking or advertising cookies in the future, we will obtain explicit consent before setting them. You will have the option to accept or decline non-essential cookies." },
    { title: "Managing Cookies", body: "You can clear cookies and local storage in your browser settings. Clearing local storage resets your saved cookie preference." },
    { title: "Browser-Specific Instructions", body: "Chrome: Settings > Privacy and security > Cookies. Firefox: Preferences > Privacy & Security > Cookies. Safari: Preferences > Privacy > Cookies. Edge: Settings > Cookies and site permissions." },
    { title: "CCPA and Cookies", body: `California residents have the right to opt out of the sale of personal information. We do not sell data collected through cookies. For CCPA requests, contact ${siteConfig.email}. See also: Privacy Policy.` },
  ];

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Cookie Policy</h1>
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