"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { label: "Treatments", href: "/treatments" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const pageNumbers: Record<string, string> = {
  "/": "01",
  "/treatments": "02",
  "/about": "03",
  "/journal": "04",
  "/contact": "05",
};

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const pageNum = pageNumbers[pathname] || "01";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[9980] transition-all duration-500 px-8 md:px-12 h-[68px] flex items-center justify-between ${scrolled ? "nav-scrolled" : ""}`}
      >
        {/* Left — wordmark */}
        <Link href="/" className="font-playfair italic text-[20px] text-off-white tracking-wide z-10">
          Lumière
        </Link>

        {/* Centre — page indicator */}
        <span className="hidden md:block label absolute left-1/2 -translate-x-1/2 opacity-40">
          {pageNum} / 05
        </span>

        {/* Right — links + CTA */}
        <div className="hidden md:flex items-center gap-8">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className={`label transition-opacity hover:opacity-100 ${pathname === p.href ? "opacity-100" : "opacity-40"}`}
            >
              {p.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="label border border-rose-gold text-rose-gold px-5 py-2 rounded-full hover:bg-rose-gold hover:text-void transition-all duration-300"
          >
            Begin
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden z-10 flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-[1px] bg-off-white transition-all duration-300"
              style={{
                transform: mobileOpen
                  ? i === 0 ? "rotate(45deg) translateY(6px)"
                  : i === 2 ? "rotate(-45deg) translateY(-6px)"
                  : "none"
                  : "none",
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {pages.map((p, i) => (
          <Link
            key={p.href}
            href={p.href}
            onClick={() => setMobileOpen(false)}
            className="font-playfair italic text-[36px] text-off-white opacity-80 hover:opacity-100 transition-opacity"
            style={{ transitionDelay: `${i * 0.06}s` }}
          >
            {p.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setMobileOpen(false)}
          className="btn-rose mt-4"
        >
          Begin
        </Link>
      </div>
    </>
  );
}
