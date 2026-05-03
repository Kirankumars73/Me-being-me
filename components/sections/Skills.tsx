"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { skills, techStack } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function SkillCard({ skill }: { skill: typeof skills[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y - rect.height / 2) / 10;
    const rotateY = (rect.width / 2 - x) / 10;
    gsap.to(cardRef.current, { rotateX, rotateY, duration: 0.3, ease: "power2.out", transformPerspective: 600 });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power2.out" });
  };

  return (
    <div
      ref={cardRef}
      className="card-pirate flex flex-col items-center text-center p-6 skill-card"
      style={{ transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id={`skill-${skill.name.toLowerCase().replace(/[\s.]/g, "-")}`}
    >
      <span className="text-3xl mb-3">{skill.icon}</span>
      <span className="text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-heading)", color: "var(--color-parchment)" }}>
        {skill.name}
      </span>
      <span className="text-xs mt-1 capitalize" style={{ color: "var(--color-fog)" }}>{skill.category}</span>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".skill-card");
        gsap.fromTo(cards, { opacity: 0, scale: 0.8, filter: "blur(4px)" }, {
          opacity: 1, scale: 1, filter: "blur(0px)", stagger: 0.06, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section relative" id="skills">
      <div className="container relative z-10">
        <SectionHeader eyebrow="The Loot" title="Skills & Arsenal" />
        <div ref={cardsRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-16">
          {skills.map((skill) => (<SkillCard key={skill.name} skill={skill} />))}
        </div>
        <div className="mt-8">
          <p className="text-center text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "var(--color-fog)", fontFamily: "var(--font-heading)" }}>Tech Stack</p>
          <div className="marquee-container">
            <div className="marquee-content">
              {[...techStack, ...techStack].map((tech, i) => (
                <span key={i} className="text-lg tracking-wider" style={{ fontFamily: "var(--font-mono)", color: i % 2 === 0 ? "var(--color-gold)" : "var(--color-parchment)", opacity: 0.6 }}>
                  {tech}<span className="mx-4 inline-block" style={{ color: "var(--color-border)" }}>✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
