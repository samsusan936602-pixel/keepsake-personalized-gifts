"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";
import { Lock, Truck, ChevronRight } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";
import { checkoutSteps, paymentUnavailableMessage } from "@/lib/checkout";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const total = cartTotal(items);
  const [details, setDetails] = useState<Record<string, string>>({});
  const field = (name: string) => ({ name, "aria-label": name, value: details[name] || "", onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDetails(previous => ({ ...previous, [name]: e.target.value })) });
  const [step, setStep] = useState(1);

  const shipping = total >= siteConfig.shipping.freeThreshold ? 0 : siteConfig.shipping.standardRate;
  const tax = 0;
  const grandTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-3">Your cart is empty</h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">Add some items before checking out.</p>
        <Link href="/shop" className="btn-primary inline-block px-8 py-3 rounded-lg text-sm uppercase tracking-wider">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-3xl font-semibold text-[var(--text)] mb-2">Checkout</h1>
      <div className="flex flex-wrap items-center gap-2 mb-8 text-xs font-body tracking-wide">
        {checkoutSteps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step >= i + 1 ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-elevated)] text-[var(--text-muted)]'}`}>{step > i + 1 ? '✓' : i + 1}</span>
            <span className={step >= i + 1 ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'}>{label}</span>
            {i < checkoutSteps.length - 1 && <ChevronRight size={14} className="text-[var(--text-muted)]" />}
          </div>
        ))}
      </div>

      <div id="payment-status" role="status" className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
          <Lock size={14} aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text)]">Checkout status</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{paymentUnavailableMessage}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {step === 1 && (
            <RevealOnScroll>
              <form onSubmit={(event) => { event.preventDefault(); setStep(2); }} className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Contact Information</h2>
                <div className="space-y-3">
                  <input type="email" required placeholder="Email address" {...field("Email address")} className="input-brand min-w-0 w-full w-full px-4 py-3 text-sm rounded-lg" />
                  <input type="tel" {...field("Phone number (optional)")} placeholder="Phone number (optional)" className="input-brand min-w-0 w-full w-full px-4 py-3 text-sm rounded-lg" />
                </div>
                <button type="submit" className="btn-primary mt-6 w-full py-3 rounded-lg text-sm uppercase tracking-wider">Continue to Shipping</button>
              </form>
            </RevealOnScroll>
          )}
          {step === 2 && (
            <RevealOnScroll>
              <form onSubmit={(event) => { event.preventDefault(); setStep(3); }} className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-3">
                  <input required pattern=".*\S.*" {...field("First name")} placeholder="First name" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg col-span-1" />
                  <input required pattern=".*\S.*" {...field("Last name")} placeholder="Last name" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg col-span-1" />
                  <input required pattern=".*\S.*" {...field("Street address")} placeholder="Street address" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg col-span-2" />
                  <input required pattern=".*\S.*" {...field("City")} placeholder="City" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg" />
                  <select aria-label="Country" required className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg"><option>United States</option></select>
                  <input required pattern=".*\S.*" {...field("State")} placeholder="State" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg" />
                  <input required pattern="[0-9]{5}(-[0-9]{4})?" title="Enter a 5-digit ZIP code or ZIP+4" {...field("ZIP code")} placeholder="ZIP code" className="input-brand min-w-0 w-full px-4 py-3 text-sm rounded-lg" />
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <Truck size={14} className="text-[var(--accent)]" /> Free shipping on orders over ${siteConfig.shipping.freeThreshold}. Standard delivery: 2-6 business days.
                </div>
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="btn-ghost px-6 py-3 rounded-lg text-sm">Back</button>
                  <button type="submit" className="btn-primary flex-1 py-3 rounded-lg text-sm uppercase tracking-wider">Continue to Payment</button>
                </div>
              </form>
            </RevealOnScroll>
          )}
          {step === 3 && (
            <RevealOnScroll>
              <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 id="payment-heading" className="font-semibold mb-4 text-[var(--text)]">Payment</h2>
                <div id="payment-unavailable" role="alert" aria-describedby="payment-heading" className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                  <p className="text-sm font-semibold text-[var(--text)]">Card payment is temporarily unavailable</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{paymentUnavailableMessage}</p>
                </div>
                <div aria-disabled="true" className="mt-5 space-y-3 opacity-60">
                  <div className="rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-muted)]">Card number <span className="float-right">Unavailable</span></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-muted)]">Expiration date</div>
                    <div className="rounded-lg border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-muted)]">Security code</div>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-ghost px-6 py-3 rounded-lg text-sm">Back</button>
                  <button onClick={() => setStep(4)} className="btn-primary flex-1 py-3 rounded-lg text-sm uppercase tracking-wider">Continue to Review</button>
                </div>
              </div>
            </RevealOnScroll>
          )}
          {step === 4 && (
            <RevealOnScroll>
              <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h2 className="font-semibold mb-4 text-[var(--text)]">Review & Place Order</h2>
                <div className="space-y-4 text-sm"><div><p className="text-xs uppercase mb-1">Contact &amp; shipping</p><p>{details["Email address"]}</p><p>{details["First name"]} {details["Last name"]}</p><p>{details["Street address"]}</p><p>{details["City"]}, {details["State"]} {details["ZIP code"]}, United States</p></div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">Shipping Method</p>
                    <p className="text-[var(--text)]">Standard Shipping ({shipping === 0 ? 'Free' : formatUSD(shipping)}) — 2-6 business days</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">Payment</p>
                    <p className="text-[var(--text-secondary)]">{paymentUnavailableMessage}</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(3)} className="btn-ghost px-6 py-3 rounded-lg text-sm">Back</button>
                  <button disabled aria-describedby="payment-status" className="btn-primary flex-1 cursor-not-allowed py-3 text-sm uppercase tracking-wider opacity-45">Place Order</button>
                </div>
              </div>
            </RevealOnScroll>
          )}
        </div>

        <div className="rounded-lg p-6 h-fit sticky top-24" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
          <h2 className="font-semibold mb-4 text-[var(--text)]">Order Summary</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="flex gap-3 text-sm">
                <img src={item.image} alt="" className="h-12 w-12 rounded object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="line-clamp-1 text-[var(--text)]">{item.title}</div>
                  <div className="text-xs text-[var(--text-muted)]">x{item.qty} · {item.variant}</div>
                </div>
                <span className="font-medium text-[var(--text)] flex-shrink-0">{formatUSD(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2 text-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="text-[var(--text)]">{formatUSD(total)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Shipping</span><span className="text-[var(--text)]">{shipping === 0 ? 'Free' : formatUSD(shipping)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Tax</span><span className="text-[var(--text)]">Calculated when payments resume</span></div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-[var(--border)]">
              <span className="text-[var(--text)]">Estimated total</span><span className="text-[var(--accent)]">{formatUSD(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
