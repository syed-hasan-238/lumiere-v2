"use client";
import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const treatmentOptions = [
  "Hydra Luminance Facial",
  "Precision Lip Architecture",
  "Dermal Renewal Peel",
  "Sculpt & Contour",
  "Bespoke Anti-Ageing",
  "LED Skin Therapy",
  "Not sure yet",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", treatment: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      const els = heroRef.current.querySelectorAll(".c-reveal");
      gsap.fromTo(els,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out", delay: 0.3 }
      );
    }
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* ── MAIN ── */}
      <section className="min-h-screen px-8 md:px-12 pt-40 pb-20" style={{ background: "var(--void)" }}>
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-start">

            {/* Left — info */}
            <div ref={heroRef}>
              <span className="c-reveal label block mb-8 opacity-50">05 — Contact</span>

              <h1 className="c-reveal font-playfair italic text-off-white mb-12"
                style={{ fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.08, opacity: 0 }}>
                Begin your<br />assessment.
              </h1>

              <div className="c-reveal space-y-5 mb-14" style={{ opacity: 0 }}>
                {[
                  { icon: "—", label: "Address", value: "14 Mount Street, Mayfair, London W1K 3NX" },
                  { icon: "—", label: "Phone", value: "+44 20 7946 0312" },
                  { icon: "—", label: "Email", value: "hello@lumiereästhetics.co.uk" },
                  { icon: "—", label: "Hours", value: "Monday – Saturday · 10am – 7pm" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="label opacity-30 mt-0.5 flex-shrink-0">{item.icon}</span>
                    <div>
                      <span className="label block mb-1 opacity-40">{item.label}</span>
                      <p className="font-inter font-light text-[14px]"
                        style={{ color: "rgba(245,240,235,0.6)" }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Note */}
              <div className="c-reveal" style={{ opacity: 0, borderLeft: "1px solid rgba(201,149,108,0.3)" }}>
                <p className="pl-5 font-inter font-light text-[12px] leading-[1.9]"
                  style={{ color: "rgba(245,240,235,0.3)" }}>
                  We read every message personally.<br />
                  We respond within 24 hours.<br />
                  We will tell you if we are not the right fit.
                </p>
              </div>
            </div>

            {/* Right — form */}
            <div ref={formRef} style={{ opacity: 0 }}>
              {submitted ? (
                <div className="flex flex-col items-start pt-20">
                  <div className="w-8 h-[1px] bg-rose-gold mb-8" />
                  <h2 className="font-playfair italic text-off-white mb-4"
                    style={{ fontSize: "clamp(28px, 3vw, 44px)" }}>
                    We&apos;ll be in touch.
                  </h2>
                  <p className="font-inter font-light text-[14px]"
                    style={{ color: "rgba(245,240,235,0.4)" }}>
                    Thank you. Expect to hear from us within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8 pt-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full name"
                      required
                      className="lumiere-field"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      required
                      className="lumiere-field"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <select
                      className="lumiere-field"
                      value={form.treatment}
                      onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                      required
                    >
                      <option value="">Treatment interest</option>
                      {treatmentOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Your message"
                      rows={4}
                      className="lumiere-field resize-none"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="self-start font-inter font-light text-[14px] flex items-center gap-3 group"
                    style={{ color: "var(--rose-gold)" }}
                  >
                    <span>Send</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <div className="relative w-full" style={{ height: "320px" }}>
        <div className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: "rgba(8,8,8,0.3)" }} />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.0!2d-0.1505!3d51.5115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760526c716de79%3A0x2ca76e10be05ffb2!2s14%20Mount%20St%2C%20London%20W1K%203NX!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(100%) brightness(0.35) contrast(1.1)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lumière Aesthetics"
        />
      </div>
    </>
  );
}
