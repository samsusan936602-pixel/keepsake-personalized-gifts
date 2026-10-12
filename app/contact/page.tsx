import { siteConfig } from "@/config/site";
export default function ContactPage() {
 return <main className="mx-auto max-w-3xl px-4 py-16"><h1 className="font-display text-4xl mb-6">Contact Us</h1><p className="mb-4">Questions about a product, personalization, or an order? Email our support team.</p><p className="font-semibold mb-3">{siteConfig.legal.companyName}</p><a className="text-[var(--accent)] underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></main>;
}
