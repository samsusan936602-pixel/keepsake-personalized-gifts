"use client";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock, ChevronRight } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="min-h-screen mx-auto max-w-[1400px] px-4 lg:px-8 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text)] mb-3">Contact Us</h1>
        <p className="text-[var(--text-secondary)] mb-12 max-w-xl">Questions about your order, a custom request, or a bulk inquiry? We're here to help.</p>
      </RevealOnScroll>

      <div className="grid gap-12 lg:grid-cols-2">
        <RevealOnScroll>
          <div>
            {submitted ? (
              <div className="rounded-lg p-8 text-center" style={{ background: 'var(--surface)', border: '1px solid var(--accent)' }}>
                <p className="font-display text-xl text-[var(--accent)] mb-2">Thank you!</p>
                <p className="text-sm text-[var(--text-secondary)]">We'll get back to you within 24 business hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="First name" className="input-brand px-4 py-3 text-sm rounded-lg" />
                  <input required placeholder="Last name" className="input-brand px-4 py-3 text-sm rounded-lg" />
                </div>
                <input type="email" required placeholder="Email address" className="input-brand w-full px-4 py-3 text-sm rounded-lg" />
                <input placeholder="Order number (optional)" className="input-brand w-full px-4 py-3 text-sm rounded-lg" />
                <select className="input-brand w-full px-4 py-3 text-sm rounded-lg">
                  <option>General inquiry</option>
                  <option>Order status</option>
                  <option>Custom request</option>
                  <option>Bulk / corporate gifts</option>
                  <option>Returns</option>
                </select>
                <textarea required placeholder="Your message" rows={5} className="input-brand w-full px-4 py-3 text-sm rounded-lg resize-none" />
                <button type="submit" className="btn-primary w-full py-3 rounded-lg text-sm uppercase tracking-wider flex items-center justify-center gap-2">Send Message <ChevronRight size={16} /></button>
              </form>
            )}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="space-y-6">
            <div className="rounded-lg p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-4">Contact Information</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3"><MapPin size={18} className="text-[var(--accent)] mt-0.5 flex-shrink-0" /><div><p className="font-medium text-[var(--text)]">Address</p><p className="text-[var(--text-secondary)]">{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p></div></div>
                <div className="flex items-center gap-3"><Phone size={18} className="text-[var(--accent)] flex-shrink-0" /><div><p className="font-medium text-[var(--text)]">Phone</p><p className="text-[var(--text-secondary)]">{siteConfig.phone}</p></div></div>
                <div className="flex items-center gap-3"><Mail size={18} className="text-[var(--accent)] flex-shrink-0" /><div><p className="font-medium text-[var(--text)]">Email</p><a href={`mailto:${siteConfig.email}`} className="text-[var(--accent)] link-underline">{siteConfig.email}</a></div></div>
                <div className="flex items-center gap-3"><Clock size={18} className="text-[var(--accent)] flex-shrink-0" /><div><p className="font-medium text-[var(--text)]">Hours</p><p className="text-[var(--text-secondary)]">Mon-Fri 9am-6pm ET</p></div></div>
              </div>
            </div>
            <div className="rounded-lg p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-3">Quick Links</h2>
              <ul className="space-y-2 text-sm">
                <li><a href="/faq" className="text-[var(--accent)] link-underline">FAQ — Common questions</a></li>
                <li><a href="/shipping" className="text-[var(--accent)] link-underline">Shipping information</a></li>
                <li><a href="/returns" className="text-[var(--accent)] link-underline">Returns & exchanges</a></li>
                <li><a href="/size-guide" className="text-[var(--accent)] link-underline">Size guide</a></li>
                <li><a href="/care-guide" className="text-[var(--accent)] link-underline">Care guide</a></li>
              </ul>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}