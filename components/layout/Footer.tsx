"use client";
import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)] mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl font-bold tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors">{siteConfig.name}</Link>
            <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">Thoughtfully personalized gifts for every milestone.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 font-body">Shop</h4>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">All Products</Link></li>
              <li><Link href="/shop?cat=custom-jewelry" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Custom Jewelry</Link></li>
              <li><Link href="/shop?cat=photo-gifts" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Photo Gifts</Link></li>
              <li><Link href="/shop?cat=drinkware" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Drinkware</Link></li>
              <li><Link href="/shop?cat=home-decor" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Home Decor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 font-body">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Returns</Link></li>
              <li><Link href="/warranty" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 font-body">Guides</h4>
            <ul className="space-y-2">
              <li><Link href="/size-guide" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Size Guide</Link></li>
              <li><Link href="/care-guide" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Care Guide</Link></li>
              <li><Link href="/about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 font-body">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookie-policy" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Refund Policy</Link></li>
              <li><Link href="/prop65" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/privacy#ccpa" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-4 font-body">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Mail size={16} className="flex-shrink-0 text-[var(--accent)]" /><a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--accent)] transition-colors">{siteConfig.email}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-5">
            <p className="text-xs text-[var(--text-muted)] font-body">© {new Date().getFullYear()} {siteConfig.legal.companyName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <p className="text-xs text-[var(--text-muted)]">Payments temporarily unavailable</p>
              <span className="hidden text-xs text-[var(--text-muted)] sm:inline">·</span>
              <Link href="/accessibility" className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
