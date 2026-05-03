"use client";

import { useEffect, useRef } from "react";
import { goldLineReveal } from "@/lib/animations";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  id?: string;
}

export default function SectionHeader({ eyebrow, title, id }: SectionHeaderProps) {
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (dividerRef.current) {
      goldLineReveal(dividerRef.current);
    }
  }, []);

  return (
    <div className="text-center mb-16" id={id}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <div
        ref={dividerRef}
        className="h-[2px] mx-auto mt-4"
        style={{
          width: 0,
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
      />
    </div>
  );
}
