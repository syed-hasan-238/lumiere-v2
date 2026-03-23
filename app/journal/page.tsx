"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    id: 1,
    title: "Why we turned away 200 clients last year",
    excerpt: "Selectivity is not elitism. It is integrity. At Lumière, we decline clients whose goals conflict with our philosophy — not because we judge them, but because we cannot serve them honestly.",
    date: "March 2025",
    tag: "Philosophy",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1400&h=700&fit=crop&auto=format",
    large: true,
  },
  {
    id: 2,
    title: "The myth of the lunchtime procedure",
    excerpt: "The promise of 'no downtime' has done more harm to the aesthetics industry than almost anything else. Real results require real time.",
    date: "February 2025",
    tag: "Education",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=700&fit=crop&auto=format",
    large: false,
  },
  {
    id: 3,
    title: "What your skin is trying to tell you",
    excerpt: "Your skin is the body's most visible communicator. Before any treatment, we listen to what it's saying. Not to silence it — to understand it.",
    date: "January 2025",
    tag: "Skin Science",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&h=700&fit=crop&auto=format",
    large: false,
  },
];

export default function JournalPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const articlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      const el = heroRef.current.querySelector("h1");
      if (el) {
        gsap.fromTo(el,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.3 }
        );
      }
    }

    if (articlesRef.current) {
      const cards = articlesRef.current.querySelectorAll(".article-card");
      gsap.fromTo(cards,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power3.out",
          scrollTrigger: {
            trigger: articlesRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="min-h-[50vh] flex flex-col justify-end pb-16 pt-40 px-8 md:px-12 relative overflow-hidden"
        style={{ background: "var(--off-white)" }}
      >
        <span className="watermark top-8 left-1/2 -translate-x-1/2 text-charcoal">Journal</span>
        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <span className="label block mb-5">04 — Perspectives</span>
          <h1 className="font-playfair font-normal text-charcoal opacity-0"
            style={{ fontSize: "clamp(44px, 7vw, 110px)", lineHeight: 1.05 }}>
            Journal
          </h1>
          <p className="font-inter font-light text-[16px] mt-5 max-w-[480px]"
            style={{ color: "rgba(28,28,30,0.5)" }}>
            Perspectives on skin, science, and the art of doing less.
          </p>
        </div>
      </section>

      {/* ── ARTICLES ── */}
      <section ref={articlesRef} className="section-pad px-8 md:px-12"
        style={{ background: "var(--off-white)" }}>
        <div className="max-w-[1400px] mx-auto">

          {/* Large article */}
          <div className="article-card opacity-0 mb-6 group">
            <Link href="#" className="block">
              <div className="relative overflow-hidden" style={{ height: "clamp(300px, 45vh, 520px)" }}>
                <Image
                  src={articles[0].img}
                  alt={articles[0].title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  style={{ filter: "saturate(0.75)" }}
                />
                <div className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: "rgba(201,149,108,0)", }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,149,108,0.15)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,149,108,0)"; }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.75) 0%, transparent 50%)" }} />

                {/* Labels */}
                <div className="absolute top-6 left-6">
                  <span className="label text-[9px] bg-void/60 px-3 py-1.5 backdrop-blur-sm">
                    {articles[0].tag}
                  </span>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="label text-[9px] opacity-60">{articles[0].date}</span>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-8 left-8 right-8">
                  <h2 className="font-playfair font-normal text-off-white"
                    style={{ fontSize: "clamp(22px, 3vw, 42px)", lineHeight: 1.2 }}>
                    {articles[0].title}
                  </h2>
                  <p className="font-inter font-light text-[13px] mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: "rgba(245,240,235,0.65)" }}>
                    {articles[0].excerpt}
                  </p>
                </div>

                {/* Read more arrow */}
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="label text-off-white">Read →</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Two smaller articles */}
          <div className="grid md:grid-cols-2 gap-6">
            {articles.slice(1).map((article) => (
              <div key={article.id} className="article-card opacity-0 group">
                <Link href="#" className="block">
                  <div className="relative overflow-hidden" style={{ height: "320px" }}>
                    <Image
                      src={article.img}
                      alt={article.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-105"
                      style={{ filter: "saturate(0.72)" }}
                    />
                    <div
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{ background: "rgba(201,149,108,0)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,149,108,0.15)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(201,149,108,0)"; }}
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.8) 0%, transparent 55%)" }} />

                    <div className="absolute top-5 left-5">
                      <span className="label text-[9px] bg-void/60 px-2 py-1 backdrop-blur-sm">{article.tag}</span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="label text-[9px] opacity-50 block mb-2">{article.date}</span>
                      <h3 className="font-playfair font-normal text-off-white"
                        style={{ fontSize: "clamp(18px, 2.2vw, 28px)", lineHeight: 1.25 }}>
                        {article.title}
                      </h3>
                      <p className="font-inter font-light text-[12px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ color: "rgba(245,240,235,0.6)" }}>
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="label text-off-white text-[9px]">Read →</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── CTA strip ── */}
      <section className="py-16 px-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{ background: "var(--charcoal)", borderTop: "1px solid rgba(201,149,108,0.1)" }}>
        <div className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-playfair italic text-off-white text-center md:text-left"
            style={{ fontSize: "clamp(18px, 2.5vw, 32px)" }}>
            Ready to begin your skin journey?
          </p>
          <Link href="/contact" className="btn-rose flex-shrink-0">
            Book a consultation
          </Link>
        </div>
      </section>
    </>
  );
}
