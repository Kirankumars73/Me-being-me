"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center transition-opacity duration-500"
      style={{
        background: "var(--color-bg)",
        opacity: progress >= 100 ? 0 : 1,
      }}
      id="loading-screen"
    >
      {/* Ship Wheel SVG */}
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        style={{ animation: "compassSpin 3s linear infinite" }}
      >
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke="var(--color-gold-dim)"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <circle
          cx="40"
          cy="40"
          r="25"
          stroke="var(--color-gold)"
          strokeWidth="1"
          opacity="0.3"
        />
        <circle cx="40" cy="40" r="4" fill="var(--color-gold)" />
        {/* Spokes */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="40"
            y1="40"
            x2={40 + 32 * Math.cos((angle * Math.PI) / 180)}
            y2={40 + 32 * Math.sin((angle * Math.PI) / 180)}
            stroke="var(--color-gold)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* Progress bar (rope) */}
      <div className="mt-8 w-48 h-[3px] rounded-full overflow-hidden" style={{ background: "var(--color-border)" }}>
        <div
          className="h-full rounded-full transition-all duration-200"
          style={{
            width: `${Math.min(progress, 100)}%`,
            background: "linear-gradient(90deg, var(--color-gold-dim), var(--color-gold))",
          }}
        />
      </div>

      <p
        className="mt-4 text-xs tracking-[0.3em] uppercase"
        style={{ color: "var(--color-fog)", fontFamily: "var(--font-heading)" }}
      >
        Setting Sail...
      </p>
    </div>
  );
}
