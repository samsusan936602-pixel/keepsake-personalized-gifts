"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/store/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      login(data.user, data.token);
      router.push("/account");
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-2 text-center">Sign In</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-8 text-center">Access your account and order history.</p>
        {error && <div className="mb-4 p-3 rounded-lg text-sm text-[var(--danger)]" style={{ background: 'var(--surface)', border: '1px solid var(--danger)' }}>{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="input-brand w-full px-4 py-3 text-sm rounded-lg" />
          <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-brand w-full px-4 py-3 text-sm rounded-lg" />
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 rounded-lg text-sm uppercase tracking-wider disabled:opacity-50">{loading ? "Signing in..." : "Sign In"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">Don't have an account? <Link href="/register" className="text-[var(--accent)] link-underline">Create one</Link></p>
      </div>
    </main>
  );
}
