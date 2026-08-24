"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/store/auth";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const { user, isAuthenticated, logout, hydrate } = useAuth();
  const router = useRouter();
  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { const timer = setTimeout(() => { if (!isAuthenticated) router.push("/login"); }, 500); return () => clearTimeout(timer); }, [isAuthenticated, router]);

  if (!isAuthenticated) return <div className="min-h-screen flex items-center justify-center"><p className="text-[var(--text-muted)]">Redirecting...</p></div>;

  return (
    <main className="min-h-screen mx-auto max-w-4xl px-4 lg:px-8 py-12">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-2">My Account</h1>
      <p className="text-[var(--text-secondary)] mb-8">Welcome back, {user?.name || "Guest"}</p>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
          <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-4">Profile</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Name</dt><dd className="text-[var(--text)]">{user?.name || "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Email</dt><dd className="text-[var(--text)]">{user?.email || "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Member since</dt><dd className="text-[var(--text)]">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</dd></div>
          </dl>
        </div>
        <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
          <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-4">Quick Links</h2>
          <ul className="space-y-3 text-sm">
            <li><Link href="/shop" className="text-[var(--accent)] link-underline">Continue Shopping</Link></li>
            <li><Link href="/orders" className="text-[var(--accent)] link-underline">Order History</Link></li>
            <li><Link href="/contact" className="text-[var(--accent)] link-underline">Contact Support</Link></li>
            <li><button onClick={() => { logout(); router.push("/"); }} className="text-[var(--danger)] link-underline">Sign Out</button></li>
          </ul>
        </div>
      </div>
    </main>
  );
}
