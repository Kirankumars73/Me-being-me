"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { gsap } from "gsap";
import dynamic from "next/dynamic";

const OceanScene = dynamic(
  () => import("@/components/canvas/OceanScene"),
  { ssr: false }
);

// Seeded random for deterministic star positions
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateStars(count: number) {
  const r = (v: number) => Math.round(v * 100) / 100;
  return Array.from({ length: count }, (_, i) => ({
    width: r(seededRandom(i * 7 + 1) * 2 + 1),
    height: r(seededRandom(i * 7 + 2) * 2 + 1),
    top: r(seededRandom(i * 7 + 3) * 60),
    left: r(seededRandom(i * 7 + 4) * 100),
    opacity: r(seededRandom(i * 7 + 5) * 0.5 + 0.1),
    duration: r(8 + seededRandom(i * 7 + 6) * 12),
    delay: r(seededRandom(i * 7 + 7) * 8),
  }));
}

const stars = generateStars(50);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const [quoteText, setQuoteText] = useState("");
  const fullQuote = "Jack of All — Master of None";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Name letter animation
      if (nameRef.current) {
        const text = nameRef.current.textContent || "";
        nameRef.current.innerHTML = text
          .split("")
          .map(
            (char, i) =>
              `<span class="inline-block opacity-0" style="display:inline-block">${char === " " ? "&nbsp;" : char}</span>`
          )
          .join("");

        const letters = nameRef.current.querySelectorAll("span");
        gsap.fromTo(
          letters,
          {
            opacity: 0,
            y: 80,
            rotateX: -90,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: 0.06,
            duration: 0.8,
            ease: "back.out(1.7)",
            delay: 0.8,
          }
        );
      }

      // Scroll cue
      if (scrollCueRef.current) {
        gsap.fromTo(
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, delay: 3, duration: 1 }
        );
      }
    }, heroRef);

    // Typewriter effect for quote
    const startDelay = setTimeout(() => {
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < fullQuote.length) {
          setQuoteText(fullQuote.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
        }
      }, 60);
      return () => clearInterval(typeInterval);
    }, 2200);

    return () => {
      ctx.revert();
      clearTimeout(startDelay);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Animated background layers */}
      <div className="absolute inset-0">
        {/* Three.js Ocean */}
        <OceanScene />
        {/* Ocean gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, transparent 30%, var(--color-bg) 75%)",
            zIndex: 2,
          }}
        />
        {/* Stars */}
        <div className="absolute inset-0 overflow-hidden">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: star.width + "px",
                height: star.height + "px",
                top: star.top + "%",
                left: star.left + "%",
                background: "var(--color-parchment)",
                opacity: star.opacity,
                animation: `particleFloat ${star.duration}s ease-in-out infinite`,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>
        {/* Fog layers */}
        <div className="fog-layer" style={{ top: "60%" }} />
        <div className="fog-layer" style={{ top: "70%", animationDuration: "25s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Eyebrow */}
        <p
          className="mb-4 text-xs tracking-[0.4em] uppercase opacity-0"
          style={{
            color: "var(--color-gold)",
            fontFamily: "var(--font-heading)",
            animation: "fadeIn 1s ease forwards 0.3s",
          }}
        >
          Freelance Developer & Designer
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 700,
            color: "var(--color-parchment)",
            lineHeight: 1.1,
            perspective: "600px",
          }}
        >
          Kiran Kumar S
        </h1>

        {/* Quote with typewriter */}
        <p
          ref={quoteRef}
          className="text-xl md:text-2xl italic mb-8"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-fog)",
            minHeight: "2em",
          }}
        >
          &ldquo;{quoteText}&rdquo;
          {quoteText.length < fullQuote.length && (
            <span className="typewriter-cursor" />
          )}
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0"
          style={{ animation: "fadeIn 1s ease forwards 2.8s" }}
        >
          <a href="#projects" className="btn-gold" id="hero-cta-projects">
            View My Voyages
          </a>
          <a href="#contact" className="btn-gold-filled" id="hero-cta-contact">
            Hire the Captain
          </a>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
        style={{ animation: "scrollBounce 2s ease-in-out infinite" }}
      >
        <p
          className="text-xs tracking-[0.2em] uppercase"
          style={{ color: "var(--color-fog)", fontFamily: "var(--font-heading)" }}
        >
          Scroll Down
        </p>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
        >
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* CSS fadeIn keyframe */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
