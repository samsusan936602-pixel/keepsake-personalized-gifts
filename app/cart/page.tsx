"use client";
import Link from "next/link";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const updateQty = useCart((s) => s.updateQty);
  const total = cartTotal(items);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-3xl font-semibold text-[var(--text)]">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-[var(--text-muted)] mb-4">Your cart is empty</p>
          <Link href="/shop" className="btn-primary px-6 py-3 rounded-lg text-sm font-medium">Continue Shopping</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="flex gap-4 rounded-lg p-4" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <img src={item.image} alt={item.title} className="h-16 w-16 sm:h-24 sm:w-24 shrink-0 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-[var(--text)]">{item.title}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">{item.variant}</div>
                  <div className="mt-3 flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.productId, item.variant, item.qty - 1)} className="h-7 w-7 rounded-md border text-sm flex items-center justify-center text-[var(--text)]" style={{ borderColor: 'var(--border)' }}>-</button>
                      <span className="text-sm w-5 text-center text-[var(--text)]">{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, item.variant, item.qty + 1)} className="h-7 w-7 rounded-md border text-sm flex items-center justify-center text-[var(--text)]" style={{ borderColor: 'var(--border)' }}>+</button>
                    </div>
                    <span className="font-semibold text-[var(--accent)]">{formatUSD(item.price * item.qty)}</span>
                  </div>
                </div>
                <button onClick={() => remove(item.productId, item.variant)} className="text-sm text-[var(--text-muted)] hover:text-[var(--danger)] self-start">&times;</button>
              </div>
            ))}
          </div>
          <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 className="font-semibold text-[var(--text)]">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="text-[var(--text)]">{formatUSD(total)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Shipping</span><span className="text-[var(--text-muted)]">Calculated at checkout</span></div>
              <div className="border-t pt-2 mt-2 flex justify-between font-semibold text-base" style={{ borderColor: 'var(--border)' }}>
                <span className="text-[var(--text)]">Total</span><span className="text-[var(--accent)]">{formatUSD(total)}</span>
              </div>
            </div>
            <a href="/checkout" className="btn-primary block mt-4 py-3 rounded-lg text-center text-sm font-semibold">Checkout</a>
            <Link href="/shop" className="block mt-3 text-center text-sm text-[var(--text-muted)] hover:text-[var(--text)]">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
}