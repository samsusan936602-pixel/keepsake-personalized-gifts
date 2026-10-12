import Link from "next/link";
export default function AccountUnavailablePage() {
 return <main className="mx-auto max-w-2xl px-4 py-20"><h1 className="font-display text-3xl mb-4">Accounts are temporarily unavailable</h1><p className="mb-6">You can browse products and continue with guest checkout.</p><Link href="/shop" className="btn-primary">Continue shopping</Link></main>;
}
