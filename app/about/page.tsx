"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: "2010", label: "Trained, Cambridge" },
  { year: "2013", label: "Clinical research, skin biology" },
  { year: "2015", label: "First private practice" },
  { year: "2018", label: "Mayfair location secured" },
  { year: "2019", label: "Lumière founded" },
  { year: "2024", label: "2,400 clients later" },
];

const stats = [
  { value: 2400, suffix: "+", label: "Clients" },
  { value: 14, suffix: "", label: "Years" },
  { value: 98, suffix: "%", label: "Retention" },
];

export default function AboutPage() {
  const nameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const overlayTextRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Name rotation
    if (nameRef.current) {
      gsap.to(nameRef.current, {
        rotateY: 5,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.fromTo(nameRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 }
      );
    }

    // Portrait reveal on scroll
    if (portraitRef.current) {
      gsap.fromTo(portraitRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: portraitRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Overlay text lines
    if (overlayTextRef.current) {
      const lines = overlayTextRef.current.querySelectorAll(".ot-line");
      gsap.fromTo(lines,
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.2, ease: "power3.out",
          scrollTrigger: {
            trigger: overlayTextRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Story slide in
    if (storyRef.current) {
      gsap.fromTo(storyRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Timeline nodes
    if (timelineRef.current) {
      const nodes = timelineRef.current.querySelectorAll(".tl-node");
      gsap.fromTo(nodes,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.12, ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Stat counters
    statsRef.current.forEach((el, i) => {
      if (!el) return;
      const target = stats[i].value;
      const numEl = el.querySelector(".stat-val");
      if (!numEl) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        onUpdate: () => { numEl.textContent = Math.round(obj.val).toLocaleString(); },
      });
    });
  }, []);

  return (
    <>
      {/* ── OPENING — NAME ── */}
      <section className="min-h-screen flex items-center justify-center relative"
        style={{ background: "var(--void)", perspective: "800px" }}>
        <div
          ref={nameRef}
          className="text-center opacity-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="label block mb-6 opacity-50">03 — Founder</span>
          <h1 className="font-playfair italic text-off-white"
            style={{ fontSize: "clamp(40px, 7vw, 100px)", lineHeight: 1.1 }}>
            Dr. Elara Voss
          </h1>
          <div className="w-12 h-[1px] bg-rose-gold/40 mx-auto mt-8" />
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-[1px] h-12 bg-rose-gold" style={{ animation: "float 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* ── PORTRAIT REVEAL ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "100vh" }}>
        <div
          ref={portraitRef}
          className="relative w-full"
          style={{ height: "100vh", clipPath: "inset(0 0 100% 0)" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&h=900&fit=crop&auto=format"
            alt="Dr. Elara Voss"
            fill
            className="object-cover object-top"
            style={{ filter: "saturate(0.75)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.8) 0%, rgba(8,8,8,0.2) 50%, transparent 100%)" }} />
          <div className="absolute inset-0" style={{ background: "rgba(201,149,108,0.08)", mixBlendMode: "multiply" }} />

          {/* Overlay text */}
          <div ref={overlayTextRef} className="absolute bottom-16 left-12 md:left-20">
            {["Cambridge trained.", "Mayfair based.", "Obsessively precise."].map((line, i) => (
              <p key={i} className="ot-line font-playfair italic text-off-white opacity-0"
                style={{ fontSize: "clamp(24px, 3.5vw, 48px)", lineHeight: 1.3 }}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDING STORY ── */}
      <section className="section-pad px-8 md:px-12" style={{ background: "var(--off-white)" }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-[40%_60%] gap-16 items-start">

            {/* Timeline */}
            <div ref={timelineRef} className="relative">
              <div className="absolute left-3 top-2 bottom-2 w-[1px]" style={{ background: "rgba(201,149,108,0.2)" }} />
              {timeline.map((item) => (
                <div key={item.year} className="tl-node opacity-0 flex items-start gap-6 mb-8 pl-10 relative">
                  <div className="absolute left-[9px] top-1.5 w-2 h-2 rounded-full"
                    style={{ background: "var(--rose-gold)", boxShadow: "0 0 8px rgba(201,149,108,0.5)" }} />
                  <div>
                    <span className="label block mb-1">{item.year}</span>
                    <p className="font-inter font-light text-[14px]" style={{ color: "rgba(28,28,30,0.6)" }}>
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Story */}
            <div ref={storyRef}>
              <span className="label block mb-8">Our Philosophy</span>

              <p className="font-playfair font-normal text-charcoal mb-8"
                style={{ fontSize: "clamp(22px, 2.8vw, 36px)", lineHeight: 1.35 }}>
                "Fourteen years ago, I walked out of a consultation feeling worse than when I walked in. That was the last time I let that happen — to myself, or to anyone else."
              </p>

              <div className="space-y-5 font-inter font-light text-[15px] leading-[1.9]"
                style={{ color: "rgba(28,28,30,0.65)" }}>
                <p>
                  At Lumière, we begin from a different premise. Not that something needs fixing — but that something needs finding. Your best skin already exists. Our work is simply to reveal it.
                </p>
                <p>
                  Every treatment plan is designed around you specifically: your biology, your concerns, your pace. We take no shortcuts, we make no promises we cannot keep, and we will tell you honestly when we are not the right fit.
                </p>
              </div>

              {/* Pull quote */}
              <div className="my-10 pl-6" style={{ borderLeft: "2px solid var(--rose-gold)" }}>
                <p className="font-playfair italic text-charcoal"
                  style={{ fontSize: "clamp(16px, 2vw, 22px)" }}>
                  "We will tell you honestly if we are not the right fit."
                </p>
              </div>

              {/* Stats */}
              <div className="border-t border-charcoal/10 pt-10 grid grid-cols-3 gap-8">
                {stats.map((stat, i) => (
                  <div key={stat.label} ref={(el) => { if (el) statsRef.current[i] = el; }}>
                    <div className="font-playfair text-rose-gold mb-1"
                      style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
                      <span className="stat-val">0</span>{stat.suffix}
                    </div>
                    <p className="label opacity-50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-8 md:px-12 text-center" style={{ background: "var(--charcoal)" }}>
        <span className="label block mb-6 opacity-50">Ready to begin?</span>
        <h2 className="font-playfair italic text-off-white mb-8"
          style={{ fontSize: "clamp(28px, 4vw, 56px)" }}>
          Begin your assessment.
        </h2>
        <Link href="/contact" className="btn-rose">
          Book a consultation
        </Link>
      </section>
    </>
  );
}
