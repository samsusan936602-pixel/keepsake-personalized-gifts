"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) { setTimeout(() => setShow(true), 1500); }
  }, []);
  const handleAccept = () => { localStorage.setItem("cookie-consent", "necessary"); setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-[80] glass border-t border-[var(--border)] p-4">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[var(--text-secondary)] flex-1">
              We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies are used at this time.{" "}
              <Link href="/privacy" className="text-[var(--accent)] link-underline">Privacy Policy</Link>
            </p>
            <div className="flex gap-3 flex-shrink-0">
              <button onClick={handleAccept} className="btn-primary px-6 py-2 text-xs uppercase tracking-wider">Got it</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}