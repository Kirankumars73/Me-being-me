"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { testimonials } from "@/lib/data";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const goTo = (index: number) => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        opacity: 0, y: 20, duration: 0.3, ease: "power2.in",
        onComplete: () => {
          setCurrent(index);
          gsap.fromTo(cardRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        },
      });
    }
  };

  const next = () => goTo((current + 1) % testimonials.length);
  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    autoPlayRef.current = setInterval(next, 5000);
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, [current]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current!, { opacity: 0 }, {
        opacity: 1, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 85%", toggleActions: "play none none none" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="section relative" id="testimonials">
      <div className="container relative z-10 max-w-3xl">
        <SectionHeader eyebrow="The Crew Speaks" title="Testimonials" />
        <div ref={cardRef} className="card-pirate text-center p-8 md:p-12">
          <Quote size={32} className="mx-auto mb-6" style={{ color: "var(--color-gold-dim)" }} />
          <p className="text-lg md:text-xl leading-relaxed mb-8 italic" style={{ fontFamily: "var(--font-body)", color: "var(--color-white)", opacity: 0.9 }}>
            &ldquo;{t.text}&rdquo;
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "var(--color-sea)", color: "var(--color-gold)", fontFamily: "var(--font-heading)", border: "1px solid var(--color-gold-dim)" }}>
              {t.avatar}
            </div>
            <div className="text-left">
              <p className="text-sm font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--color-parchment)" }}>{t.name}</p>
              <p className="text-xs" style={{ color: "var(--color-fog)" }}>{t.role}</p>
            </div>
          </div>
        </div>
        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button onClick={prev} className="text-[var(--color-fog)] hover:text-[var(--color-gold)] transition-colors" aria-label="Previous testimonial"><ChevronLeft size={24} /></button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} className="w-2 h-2 rounded-full transition-all duration-300" style={{ background: i === current ? "var(--color-gold)" : "var(--color-border)" }} aria-label={`Go to testimonial ${i + 1}`} />
            ))}
          </div>
          <button onClick={next} className="text-[var(--color-fog)] hover:text-[var(--color-gold)] transition-colors" aria-label="Next testimonial"><ChevronRight size={24} /></button>
        </div>
      </div>
    </section>
  );
}
