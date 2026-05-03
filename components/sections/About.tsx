"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on image
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // Parallax scroll
        gsap.to(imageRef.current, {
          y: -40,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // Text reveal
      if (textRef.current) {
        const paragraphs = textRef.current.querySelectorAll("p, h3");
        gsap.fromTo(
          paragraphs,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section relative" id="about">
      <div className="fog-layer opacity-20" />
      <div className="container relative z-10">
        <SectionHeader eyebrow="Who Am I" title="About the Captain" />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image / Avatar */}
          <div ref={imageRef} className="relative">
            <div
              className="aspect-[3/4] max-w-sm mx-auto rounded-sm overflow-hidden relative glow-gold"
              style={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
              }}
            >
              {/* Avatar Image */}
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-sea) 0%, var(--color-card) 100%)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/avatar.jpg" 
                  alt="Kiran Kumar S" 
                  className="w-full h-full object-cover"
                  style={{ filter: "grayscale(20%) contrast(110%)" }}
                />
              </div>
              {/* Decorative frame corners */}
              <div
                className="absolute top-3 left-3 w-8 h-8 border-t border-l"
                style={{ borderColor: "var(--color-gold)" }}
              />
              <div
                className="absolute top-3 right-3 w-8 h-8 border-t border-r"
                style={{ borderColor: "var(--color-gold)" }}
              />
              <div
                className="absolute bottom-3 left-3 w-8 h-8 border-b border-l"
                style={{ borderColor: "var(--color-gold)" }}
              />
              <div
                className="absolute bottom-3 right-3 w-8 h-8 border-b border-r"
                style={{ borderColor: "var(--color-gold)" }}
              />
            </div>
          </div>

          {/* Text */}
          <div ref={textRef}>
            <h3
              className="text-2xl mb-6"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--color-parchment)",
              }}
            >
              A Developer Who Loves the Craft
            </h3>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--color-white)", opacity: 0.85 }}
            >
              Ahoy! I&apos;m a full-stack developer and creative technologist who builds
              exceptional digital experiences. From pixel-perfect frontends to
              rock-solid backends, I chart courses through code with the precision
              of a seasoned navigator.
            </p>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--color-white)", opacity: 0.85 }}
            >
              My toolkit spans the modern web — React, Next.js, TypeScript,
              Node.js, Python, and everything in between. But what sets me apart
              isn&apos;t just technical skill — it&apos;s the ability to blend creativity
              with code to build things that make people say{" "}
              <span style={{ color: "var(--color-gold)" }}>&ldquo;wow.&rdquo;</span>
            </p>
            <p
              className="mb-8 leading-relaxed"
              style={{ color: "var(--color-white)", opacity: 0.85 }}
            >
              Whether it&apos;s crafting immersive 3D web experiences, building
              scalable applications, or designing elegant interfaces — I approach
              every project like a voyage: with purpose, passion, and a healthy
              dose of adventure.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "20+", label: "Projects Completed" },
                { value: "15+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="text-3xl font-bold"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs mt-1 tracking-wider uppercase"
                    style={{
                      color: "var(--color-fog)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
