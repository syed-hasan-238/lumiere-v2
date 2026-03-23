"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  { num: "01", name: "Hydra Luminance", category: "Facial · 60min", price: "£180",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=800&fit=crop&auto=format" },
  { num: "02", name: "Precision Lip", category: "Definition · 45min", price: "£320",
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1200&h=800&fit=crop&auto=format" },
  { num: "03", name: "Dermal Renewal", category: "Peel · 30min", price: "£150",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&h=800&fit=crop&auto=format" },
  { num: "04", name: "Sculpt & Contour", category: "Contouring · 75min", price: "£420",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=800&fit=crop&auto=format" },
  { num: "05", name: "Bespoke Anti-Ageing", category: "Longevity · 90min", price: "£550",
    img: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1200&h=800&fit=crop&auto=format" },
  { num: "06", name: "LED Skin Therapy", category: "Light · 45min", price: "£120",
    img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1200&h=800&fit=crop&auto=format" },
];

export default function HomeContent({ loaded }: { loaded: boolean }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const teaserRef = useRef<HTMLDivElement>(null);
  const [hoveredTreatment, setHoveredTreatment] = useState<number | null>(null);
  const [imgStyle, setImgStyle] = useState({ clipPath: "inset(0 100% 0 0)" });

  // Hero reveal on load
  useEffect(() => {
    if (!loaded) return;

    const lines = [line1Ref.current, line2Ref.current, line3Ref.current];
    const tl = gsap.timeline({ delay: 0.2 });

    // Label
    if (labelRef.current) {
      tl.fromTo(labelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }

    // Lines with character-level animation
    lines.forEach((line, i) => {
      if (!line) return;
      const chars = line.querySelectorAll(".char");
      tl.fromTo(chars,
        { y: 120, rotation: 10, opacity: 0 },
        {
          y: 0, rotation: 0, opacity: 1,
          duration: 0.8,
          stagger: 0.022,
          ease: "power4.out",
        },
        i === 0 ? "-=0.3" : "-=0.6"
      );
    });

    // Subtext + CTA
    tl.fromTo([subtextRef.current, ctaRef.current],
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.15 },
      "-=0.3"
    );

    // Scroll indicator
    if (scrollRef.current) {
      tl.fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        "-=0.2"
      );
    }

    // Breathing animation on headline
    lines.forEach(line => {
      if (!line) return;
      gsap.to(line, {
        scale: 1.003,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.5,
      });
    });
  }, [loaded]);

  // Quote reveal
  useEffect(() => {
    if (!quoteRef.current) return;
    const words = quoteRef.current.querySelectorAll(".q-word");
    gsap.fromTo(words,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  // Teaser
  useEffect(() => {
    if (!teaserRef.current) return;
    const img = teaserRef.current.querySelector(".teaser-img");
    const content = teaserRef.current.querySelector(".teaser-content");
    if (img) gsap.fromTo(img,
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.inOut",
        scrollTrigger: { trigger: teaserRef.current, start: "top 70%", toggleActions: "play none none reverse" }
      }
    );
    if (content) gsap.fromTo(content,
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: teaserRef.current, start: "top 70%", toggleActions: "play none none reverse" }
      }
    );
  }, []);

  const handleTreatmentEnter = (i: number) => {
    setHoveredTreatment(i);
    setImgStyle({ clipPath: "inset(0 0% 0 0)" });
  };

  const handleTreatmentLeave = () => {
    setHoveredTreatment(null);
    setImgStyle({ clipPath: "inset(0 100% 0 0)" });
  };

  const splitChars = (text: string) =>
    text.split("").map((char, i) => (
      <span key={i} className="char inline-block" style={{ whiteSpace: char === " " ? "pre" : "normal" }}>
        {char}
      </span>
    ));

  return (
    <div className="relative z-10">
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "transparent" }}
      >
        <div className="max-w-[1400px] mx-auto px-8 md:px-12 w-full pt-20 pb-20">
          <div ref={labelRef} className="opacity-0 mb-8">
            <span className="label">Mayfair · London · Est. 2019</span>
          </div>

          <div className="max-w-[680px]">
            {/* H1 line 1 */}
            <div className="hero-line mb-1">
              <span ref={line1Ref} className="block font-playfair italic text-off-white overflow-hidden"
                style={{ fontSize: "clamp(52px, 8vw, 120px)", lineHeight: 1.05 }}>
                {splitChars("The science")}
              </span>
            </div>
            {/* H1 line 2 */}
            <div className="hero-line mb-1">
              <span ref={line2Ref} className="block font-playfair italic text-off-white overflow-hidden"
                style={{ fontSize: "clamp(52px, 8vw, 120px)", lineHeight: 1.05 }}>
                {splitChars("of becoming")}
              </span>
            </div>
            {/* H1 line 3 — rose gold */}
            <div className="hero-line mb-10">
              <span ref={line3Ref} className="block font-playfair italic overflow-hidden"
                style={{ fontSize: "clamp(52px, 8vw, 120px)", lineHeight: 1.05, color: "var(--rose-gold)" }}>
                {splitChars("yourself.")}
              </span>
            </div>

            <p
              ref={subtextRef}
              className="opacity-0 font-inter font-light text-[16px] leading-relaxed mb-10 max-w-[320px]"
              style={{ color: "rgba(245,240,235,0.5)" }}
            >
              Precision aesthetics for the quietly confident.
            </p>

            <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-8">
              <Link href="/contact" className="btn-rose">
                Enter the clinic
              </Link>
              <Link href="/treatments" className="btn-ghost">
                View treatments
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollRef} className="opacity-0 absolute bottom-10 left-12 flex items-center gap-4">
          <span className="label opacity-40" style={{ writingMode: "vertical-rl", letterSpacing: "0.3em" }}>
            SCROLL
          </span>
          <div className="w-[1px] h-12 bg-rose-gold opacity-40" />
        </div>

        {/* Bottom right — Dr. Voss credit */}
        <div className="absolute bottom-10 right-12 hidden md:block">
          <span className="font-inter font-light text-[11px]" style={{ color: "rgba(245,240,235,0.2)" }}>
            Dr. Elara Voss, Founder
          </span>
        </div>
      </section>

      {/* ── TREATMENT INDEX ── */}
      <section className="relative py-24 overflow-hidden" style={{ background: "var(--void)" }}>
        {/* Hover image */}
        {hoveredTreatment !== null && (
          <div
            className="fixed top-0 right-0 w-[42vw] h-screen pointer-events-none z-10 overflow-hidden"
            style={{
              clipPath: imgStyle.clipPath,
              transform: "rotate(-1.5deg) scale(1.05)",
              transformOrigin: "right center",
              transition: "clip-path 0.6s cubic-bezier(0.76,0,0.24,1)",
            }}
          >
            <Image
              src={treatments[hoveredTreatment].img}
              alt={treatments[hoveredTreatment].name}
              fill
              className="object-cover"
              style={{ filter: "saturate(0.85)" }}
            />
            <div className="absolute inset-0" style={{ background: "rgba(201,149,108,0.15)", mixBlendMode: "multiply" }} />
          </div>
        )}

        <div className="max-w-[1400px] mx-auto px-8 md:px-12">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="label block mb-3">Selected Treatments</span>
              <h2 className="font-playfair font-normal text-[clamp(28px,4vw,48px)] text-off-white">
                Crafted for your skin.
              </h2>
            </div>
            <Link href="/treatments" className="btn-ghost hidden md:block">
              View all →
            </Link>
          </div>

          <div>
            {treatments.map((t, i) => (
              <div
                key={t.num}
                className="treatment-row py-6 flex items-center justify-between gap-4 pl-4 group"
                onMouseEnter={() => handleTreatmentEnter(i)}
                onMouseLeave={handleTreatmentLeave}
                data-hover
              >
                <div className="flex items-center gap-8 md:gap-16">
                  <span className="font-playfair text-[13px] opacity-30 text-rose-gold min-w-[28px]">
                    {t.num}
                  </span>
                  <span
                    className="font-playfair italic transition-colors duration-300"
                    style={{
                      fontSize: "clamp(20px, 3vw, 36px)",
                      color: hoveredTreatment === i ? "var(--rose-gold)" : "var(--off-white)",
                    }}
                  >
                    {t.name}
                  </span>
                </div>
                <div className="hidden md:flex items-center gap-12">
                  <span className="label opacity-40">{t.category}</span>
                  <span className="label">{t.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/treatments" className="btn-ghost">
              View all treatments →
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className="py-32 px-8 md:px-12" style={{ background: "var(--void)" }}>
        <div ref={quoteRef} className="max-w-[1100px] mx-auto text-center">
          <p className="font-playfair italic leading-tight"
            style={{ fontSize: "clamp(28px, 5.5vw, 72px)", color: "var(--off-white)" }}>
            {"Beauty is not a correction. It is a revelation.".split(" ").map((word, i) => (
              <span key={i} className="q-word inline-block opacity-0 mr-[0.25em]">{word}</span>
            ))}
          </p>
          <div className="w-12 h-[1px] bg-rose-gold mx-auto my-6 opacity-50" />
          <p className="label">— Dr. Elara Voss, Founder</p>
        </div>
      </section>

      {/* ── DR VOSS TEASER ── */}
      <section ref={teaserRef} className="relative overflow-hidden" style={{ minHeight: "60vh" }}>
        <div className="grid md:grid-cols-[55%_45%] min-h-[60vh]">
          <div className="teaser-img relative overflow-hidden" style={{ clipPath: "inset(0 0 100% 0)" }}>
            <Image
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=1000&fit=crop&auto=format"
              alt="Dr. Elara Voss"
              fill
              className="object-cover"
              style={{ filter: "saturate(0.8)" }}
            />
            <div className="absolute inset-0" style={{ background: "rgba(201,149,108,0.1)", mixBlendMode: "multiply" }} />
          </div>
          <div
            className="teaser-content flex flex-col justify-center px-12 md:px-16 py-20"
            style={{ background: "var(--charcoal)" }}
          >
            <span className="label block mb-6">About</span>
            <h2 className="font-playfair font-normal text-off-white mb-6"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)", lineHeight: 1.2 }}>
              14 years. 2,400 clients.<br />One philosophy.
            </h2>
            <p className="font-inter font-light text-[14px] leading-relaxed mb-8"
              style={{ color: "rgba(245,240,235,0.5)" }}>
              Dr. Elara Voss founded Lumière on a single belief: that your best skin already exists.
            </p>
            <Link href="/about" className="btn-ghost self-start">
              Meet Dr. Voss →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
