"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-void border-t border-rose-gold/20 py-16 overflow-hidden">
      <span className="watermark bottom-0 left-1/2 -translate-x-1/2 select-none">Lumière</span>
      <div className="max-w-[1400px] mx-auto px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="font-playfair italic text-[22px] text-off-white mb-3">Lumière</p>
            <p className="font-inter font-light text-[13px] text-off-white/40 mb-4 leading-relaxed">
              The science of becoming yourself.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="label hover:opacity-100 opacity-60 transition-opacity"
            >
              @lumiereästhetics
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <p className="label opacity-30 mb-2">Navigation</p>
            {[
              { label: "Treatments", href: "/treatments" },
              { label: "About", href: "/about" },
              { label: "Journal", href: "/journal" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-inter font-light text-[13px] text-off-white/40 hover:text-off-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="label opacity-30 mb-2">Legal</p>
            {["Privacy Policy", "Terms", "Cookie Policy"].map((l) => (
              <a
                key={l}
                href="#"
                className="font-inter font-light text-[13px] text-off-white/30 hover:text-off-white/60 transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-off-white/5 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="font-inter font-light text-[11px] text-off-white/20">
            © 2025 Lumière Aesthetics Ltd. All rights reserved.
          </p>
          <p className="font-inter font-light text-[11px] text-off-white/15">
            14 Mount Street, Mayfair, London W1K 3NX
          </p>
        </div>
      </div>
    </footer>
  );
}
