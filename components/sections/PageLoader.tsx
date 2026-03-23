"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function PageLoader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const loader = loaderRef.current;
    const letters = lettersRef.current;
    if (!loader || letters.length === 0) return;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loader, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          onComplete: () => {
            loader.style.display = "none";
            onComplete();
          },
        });
      },
    });

    // Letters appear from random positions
    letters.forEach((letter, i) => {
      const angle = (Math.random() - 0.5) * 600;
      const x = (Math.random() - 0.5) * 400;
      const y = (Math.random() - 0.5) * 400;

      gsap.set(letter, { x, y, rotation: angle, opacity: 0 });

      tl.to(
        letter,
        {
          x: 0,
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.4)",
        },
        i * 0.06
      );
    });

    // Hold
    tl.to({}, { duration: 0.5 });

    // Shatter out
    letters.forEach((letter, i) => {
      const angle = (Math.random() - 0.5) * 800;
      const x = (Math.random() - 0.5) * 600;
      const y = (Math.random() - 0.5) * 400;

      tl.to(
        letter,
        {
          x,
          y,
          rotation: angle,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
        },
        `>-${0.45 - i * 0.02}`
      );
    });
  }, [onComplete]);

  const word = "LUMIÈRE";

  return (
    <div id="page-loader" ref={loaderRef}>
      <div className="flex items-center gap-1">
        {word.split("").map((char, i) => (
          <span
            key={i}
            ref={(el) => { if (el) lettersRef.current[i] = el; }}
            className="loader-letter"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
