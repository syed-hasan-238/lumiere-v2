"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  {
    num: "01",
    name: "Hydra Luminance Facial",
    concept: "Skin that's forgotten how to hold light.",
    desc: "A deeply restorative treatment combining medical-grade hydration with targeted light therapy. Your skin emerges luminous — not altered, simply itself at its most optimal.",
    duration: "60 min",
    price: "From £180",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=900&fit=crop&auto=format",
  },
  {
    num: "02",
    name: "Precision Lip Architecture",
    concept: "Definition that belongs to you.",
    desc: "Subtle reshaping and definition using the most refined techniques available. The result is never 'done' — it is simply the best version of what was always there.",
    duration: "45 min",
    price: "From £320",
    img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1200&h=900&fit=crop&auto=format",
  },
  {
    num: "03",
    name: "Dermal Renewal Peel",
    concept: "Resurface. Refine. Reveal.",
    desc: "A precisely calibrated resurfacing treatment that removes what time has layered, revealing the clarity beneath. Clinical in approach, imperceptible in result.",
    duration: "30 min",
    price: "From £150",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&h=900&fit=crop&auto=format",
  },
  {
    num: "04",
    name: "Sculpt & Contour",
    concept: "Structure that was always yours.",
    desc: "Non-surgical contouring that works with your natural architecture. Dr. Voss approaches each face as an artist — understanding proportion, shadow, and the geometry of beauty.",
    duration: "75 min",
    price: "From £420",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=900&fit=crop&auto=format",
  },
  {
    num: "05",
    name: "Bespoke Anti-Ageing",
    concept: "Tailored entirely to your biology.",
    desc: "The most comprehensive offering in the Lumière portfolio. A full assessment followed by a treatment plan designed around your skin's specific behaviour, history, and future.",
    duration: "90 min",
    price: "From £550",
    img: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1200&h=900&fit=crop&auto=format",
  },
  {
    num: "06",
    name: "LED Skin Therapy",
    concept: "Clinical light for cellular renewal.",
    desc: "Medical-grade LED therapy stimulates cellular repair at the deepest level. A treatment that works invisibly — no downtime, no drama, extraordinary results over time.",
    duration: "45 min",
    price: "From £120",
    img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1200&h=900&fit=crop&auto=format",
  },
];

const beforeAfterPairs = [
  {
    before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=800&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop&auto=format",
  },
  {
    before: "https://images.unsplash.com/photo-1509460913899-515f1df34fea?w=600&h=800&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=800&fit=crop&auto=format",
  },
  {
    before: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop&auto=format",
  },
];

export default function TreatmentsPage() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const heroH1Ref = useRef<HTMLHeadingElement>(null);
  const baRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Hero headline reveal
    if (heroH1Ref.current) {
      const lines = heroH1Ref.current.querySelectorAll(".t-line");
      gsap.fromTo(lines,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out", delay: 0.3 }
      );
    }

    // Horizontal scroll
    const pin = pinRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!pin || !track) return;

    const panels = track.querySelectorAll(".h-scroll-panel");
    const totalWidth = (panels.length - 1) * window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: `+=${totalWidth + window.innerWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progress) {
              progress.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      // Panel content reveals
      panels.forEach((panel) => {
        const content = panel.querySelector(".panel-content");
        if (content) {
          gsap.fromTo(
            content,
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: gsap.getById("hscroll") as gsap.core.Tween,
                start: "left 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    });

    // Before/after section
    if (baRef.current) {
      const cards = baRef.current.querySelectorAll(".ba-card");
      gsap.fromTo(cards,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: {
            trigger: baRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => ctx.revert();
  }, []);

  const Handle = () => (
    <div style={{
      width: 40, height: 40, borderRadius: "50%",
      background: "var(--rose-gold)",
      boxShadow: "0 0 20px rgba(201,149,108,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path d="M2 8H14M2 8L5 5M2 8L5 11M14 8L11 5M14 8L11 11"
          stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );

  return (
    <>
      {/* ── HERO ── */}
      <section className="min-h-[60vh] flex items-end pb-20 pt-40 px-8 md:px-12 relative overflow-hidden"
        style={{ background: "var(--off-white)" }}>
        <span className="watermark top-8 left-1/2 -translate-x-1/2 text-charcoal">Treatments</span>
        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <span className="label block mb-6">02 — Our Specialities</span>
          <h1 ref={heroH1Ref} className="font-playfair font-normal text-charcoal"
            style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.08 }}>
            <span className="t-line block opacity-0">Crafted for your skin,</span>
            <span className="t-line block opacity-0" style={{ color: "var(--rose-gold)" }}>not a template.</span>
          </h1>
        </div>
      </section>

      {/* ── HORIZONTAL SCROLL ── */}
      <div ref={pinRef} className="overflow-hidden">
        {/* Progress bar */}
        <div className="fixed bottom-0 left-0 h-[2px] z-50 transition-all"
          style={{ background: "var(--rose-gold)", width: "0%", transition: "none" }}
          ref={progressRef}
        />

        <div ref={trackRef} className="h-scroll-container" id="hscroll-track">
          {treatments.map((t, i) => (
            <div key={t.num} className="h-scroll-panel" style={{ background: i % 2 === 0 ? "var(--charcoal)" : "var(--void)" }}>
              <div className="grid md:grid-cols-[65%_35%] h-full">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={t.img}
                    alt={t.name}
                    fill
                    className="object-cover"
                    style={{ filter: "saturate(0.82)" }}
                    priority={i === 0}
                  />
                  <div className="absolute inset-0" style={{ background: "rgba(201,149,108,0.12)", mixBlendMode: "multiply" }} />
                  {/* Big number watermark */}
                  <span className="absolute bottom-6 left-8 font-playfair font-bold"
                    style={{ fontSize: "180px", color: "rgba(245,240,235,0.06)", lineHeight: 1, userSelect: "none" }}>
                    {t.num}
                  </span>
                </div>

                {/* Content */}
                <div className="panel-content flex flex-col justify-center px-10 md:px-14 py-16">
                  <span className="label block mb-6 opacity-50">{t.num} / 06</span>
                  <h2 className="font-playfair italic text-off-white mb-4"
                    style={{ fontSize: "clamp(24px, 2.8vw, 42px)", lineHeight: 1.2 }}>
                    {t.name}
                  </h2>
                  <p className="font-playfair italic mb-6"
                    style={{ fontSize: "16px", color: "var(--rose-gold)", fontStyle: "italic" }}>
                    "{t.concept}"
                  </p>
                  <p className="font-inter font-light text-[14px] leading-relaxed mb-10"
                    style={{ color: "rgba(245,240,235,0.55)" }}>
                    {t.desc}
                  </p>
                  <div className="w-8 h-[1px] bg-rose-gold/40 mb-6" />
                  <div className="flex items-center justify-between mb-8">
                    <span className="label opacity-60">{t.duration}</span>
                    <span className="label">{t.price}</span>
                  </div>
                  <Link href="/contact" className="btn-rose self-start text-[10px] px-6 py-3">
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Final CTA panel */}
          <div className="h-scroll-panel flex items-center justify-center" style={{ background: "var(--void)" }}>
            <div className="text-center px-8">
              <span className="label block mb-6 opacity-50">Ready?</span>
              <h2 className="font-playfair italic text-off-white mb-8"
                style={{ fontSize: "clamp(36px, 5vw, 72px)" }}>
                Begin your assessment.
              </h2>
              <Link href="/contact" className="btn-rose">
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── BEFORE & AFTER ── */}
      <section ref={baRef} className="section-pad px-8 md:px-12" style={{ background: "var(--charcoal)" }}>
        <div className="max-w-[1400px] mx-auto">
          <span className="label block mb-4">Results</span>
          <h2 className="font-playfair font-normal text-off-white mb-14"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}>
            The Lumière difference.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {beforeAfterPairs.map((pair, i) => (
              <div key={i} className="ba-card relative overflow-hidden border-t border-rose-gold/30">
                <ReactCompareSlider
                  handle={<Handle />}
                  itemOne={
                    <ReactCompareSliderImage
                      src={pair.before}
                      alt="Before"
                      style={{ filter: "saturate(0.65) brightness(0.9)" }}
                    />
                  }
                  itemTwo={
                    <ReactCompareSliderImage
                      src={pair.after}
                      alt="After"
                      style={{ filter: "saturate(1.0) brightness(1.02)" }}
                    />
                  }
                  style={{ height: 400 }}
                />
                <div className="absolute top-3 left-3">
                  <span className="label text-[9px] bg-void/60 px-2 py-1 backdrop-blur-sm">Before</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="label text-[9px] bg-void/60 px-2 py-1 backdrop-blur-sm">After</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 font-inter font-light text-[11px] text-center"
            style={{ color: "rgba(245,240,235,0.25)" }}>
            Individual results may vary. All treatments performed by qualified practitioners.
          </p>
        </div>
      </section>
    </>
  );
}
