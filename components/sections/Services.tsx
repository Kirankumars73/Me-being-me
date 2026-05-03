"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const tierColors = {
  sailor: "var(--color-fog)",
  captain: "var(--color-gold)",
  admiral: "var(--color-gold-light)",
};

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".service-card");
        gsap.fromTo(cards, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, stagger: 0.2, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section relative" id="services">
      <div className="container relative z-10">
        <SectionHeader eyebrow="The Pirate's Code" title="Services" />
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.tier}
              className={`service-card card-pirate text-center relative ${service.tier === "captain" ? "md:-translate-y-4" : ""}`}
              style={{ borderColor: service.tier === "captain" ? "var(--color-gold-dim)" : undefined }}
              id={`service-${service.tier}`}
            >
              {service.tier === "captain" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] tracking-[0.2em] uppercase" style={{ background: "var(--color-gold)", color: "var(--color-bg)", fontFamily: "var(--font-heading)" }}>
                  Most Popular
                </div>
              )}
              <span className="text-4xl mb-4 block">{service.icon}</span>
              <h3 className="text-xl mb-2" style={{ fontFamily: "var(--font-heading)", color: tierColors[service.tier] }}>{service.title}</h3>
              <p className="text-sm mb-4" style={{ color: "var(--color-fog)" }}>{service.description}</p>
              <p className="text-lg font-bold mb-6" style={{ fontFamily: "var(--font-heading)", color: "var(--color-parchment)" }}>{service.price}</p>
              <div className="h-[1px] mb-6" style={{ background: "linear-gradient(90deg, transparent, var(--color-border), transparent)" }} />
              <ul className="space-y-3 text-left">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm" style={{ color: "var(--color-white)", opacity: 0.8 }}>
                    <span style={{ color: "var(--color-gold)" }}>✦</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 w-full inline-block text-center ${service.tier === "captain" ? "btn-gold-filled" : "btn-gold"}`}>
                {service.tier === "admiral" ? "Request a Quote" : "Get Started"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
