"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  useEffect(() => {
    // Only show custom cursor on desktop
    if (window.innerWidth < 1024 || "ontouchstart" in window) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    document.body.style.cursor = "none";

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.to(dot, {
        x: e.clientX - 3,
        y: e.clientY - 3,
        duration: 0.1,
      });
    };

    const handleMouseEnter = () => {
      isHovering.current = true;
      gsap.to(cursor, { scale: 1.5, borderColor: "var(--color-gold-light)", duration: 0.3 });
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      gsap.to(cursor, { scale: 1, borderColor: "var(--color-gold)", duration: 0.3 });
    };

    window.addEventListener("mousemove", moveCursor);

    // Add hover effect to all interactive elements
    const interactives = document.querySelectorAll("a, button, [role='button'], input, textarea, .card-pirate, .skill-card");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", moveCursor);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Outer ring — compass */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[10001] hidden lg:block"
        style={{
          border: "1px solid var(--color-gold)",
          mixBlendMode: "difference",
          transition: "width 0.3s, height 0.3s",
        }}
      >
        {/* Compass needle lines */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="absolute inset-0 opacity-40">
          <line x1="20" y1="4" x2="20" y2="16" stroke="var(--color-gold)" strokeWidth="0.5" />
          <line x1="20" y1="24" x2="20" y2="36" stroke="var(--color-gold)" strokeWidth="0.5" />
          <line x1="4" y1="20" x2="16" y2="20" stroke="var(--color-gold)" strokeWidth="0.5" />
          <line x1="24" y1="20" x2="36" y2="20" stroke="var(--color-gold)" strokeWidth="0.5" />
        </svg>
      </div>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[10002] hidden lg:block"
        style={{ background: "var(--color-gold)" }}
      />
    </>
  );
}
