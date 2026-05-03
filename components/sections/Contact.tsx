"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { socialLinks } from "@/lib/data";
import { Send, MapPin, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* Inline brand SVG icons */
function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

function TwitterIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
};

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (formRef.current) {
        gsap.fromTo(formRef.current, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: formRef.current, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
    if (formRef.current) formRef.current.reset();
  };

  return (
    <section ref={sectionRef} className="section relative" id="contact">
      <div className="fog-layer opacity-20" />
      <div className="container relative z-10 max-w-4xl">
        <SectionHeader eyebrow="X Marks the Spot" title="Get in Touch" />

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info Side */}
          <div className="md:col-span-2 space-y-6">
            <p className="leading-relaxed" style={{ color: "var(--color-white)", opacity: 0.85 }}>
              Ready to embark on a voyage together? Send a message in a bottle — or just fill out the form. I&apos;ll get back to you faster than a ship catches wind.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={18} style={{ color: "var(--color-gold)" }} />
                <span className="text-sm" style={{ color: "var(--color-parchment)" }}>kirankumar07112003@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} style={{ color: "var(--color-gold)" }} />
                <span className="text-sm" style={{ color: "var(--color-parchment)" }}>The Seven Seas (Remote)</span>
              </div>
            </div>
            {/* Social links */}
            <div className="flex gap-4 pt-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] || GithubIcon;
                return (
                  <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--color-fog)] hover:text-[var(--color-gold)] hover:scale-110 transition-all duration-300" style={{ border: "1px solid var(--color-border)" }} id={`contact-social-${link.name.toLowerCase()}`}>
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="md:col-span-3 space-y-4" id="contact-form">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" name="name" placeholder="Your Name" required className="input-parchment" id="contact-name" />
              <input type="email" name="email" placeholder="Your Email" required className="input-parchment" id="contact-email" />
            </div>
            <input type="text" name="subject" placeholder="Subject" className="input-parchment" id="contact-subject" />
            <textarea name="message" placeholder="Your message..." rows={5} required className="input-parchment resize-none" id="contact-message" />
            <button type="submit" disabled={status === "sending"} className="btn-gold-filled w-full flex items-center justify-center gap-2" id="contact-submit">
              {status === "sending" ? (
                <span className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: "compassSpin 1s linear infinite" }}><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="20" strokeDashoffset="10" /></svg>
                  Sending...
                </span>
              ) : status === "sent" ? (
                "Message Sent! 🏴‍☠️"
              ) : (
                <><Send size={16} /> Send the Message in a Bottle</>
              )}
            </button>
          </form>
        </div>

        {/* PayPal Tip Section */}
        <div className="mt-16 text-center">
          <div className="h-[1px] max-w-sm mx-auto mb-8" style={{ background: "linear-gradient(90deg, transparent, var(--color-border), transparent)" }} />
          <p className="eyebrow mb-2">Tip the Captain</p>
          <p className="text-sm mb-6" style={{ color: "var(--color-fog)" }}>
            If you enjoy my work, consider leaving a tip — every coin helps keep the ship sailing! 🪙
          </p>
          <div id="paypal-donate-btn" className="flex justify-center">
            <a href="https://paypal.me/kirankumars73" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-2">
              💰 Support via PayPal
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
