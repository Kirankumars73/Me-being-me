"use client";

import { socialLinks } from "@/lib/data";
import { Anchor } from "lucide-react";
import { useState } from "react";

/* Inline brand SVG icons (lucide-react removed brand icons) */
function GithubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

function TwitterIcon({ size = 22 }: { size?: number }) {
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

export default function Footer() {
  const [savvy, setSavvy] = useState(false);

  return (
    <footer
      className="relative py-16 overflow-hidden"
      style={{ background: "var(--color-surface)" }}
      id="footer"
    >
      {/* Fog */}
      <div className="fog-layer opacity-30" />

      <div className="container relative z-10">
        {/* Decorative anchor */}
        <div className="flex justify-center mb-8">
          <Anchor
            size={32}
            className="text-[var(--color-gold-dim)]"
            style={{ animation: "ropeSway 4s ease-in-out infinite" }}
          />
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon] || GithubIcon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-fog)] hover:text-[var(--color-gold)] hover:scale-110 transition-all duration-300"
                id={`footer-social-${link.name.toLowerCase()}`}
                aria-label={link.name}
              >
                <Icon size={22} />
              </a>
            );
          })}
        </div>

        {/* Navigation shortcut */}
        <div className="flex justify-center gap-6 mb-8 flex-wrap">
          {["About", "Skills", "Voyages", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-[0.15em] uppercase text-[var(--color-fog)] hover:text-[var(--color-gold)] transition-colors duration-300"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-[1px] max-w-xs mx-auto mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-border), transparent)",
          }}
        />

        {/* Copyright + Easter Egg */}
        <p
          className="text-center text-sm"
          style={{ color: "var(--color-fog)" }}
        >
          © {new Date().getFullYear()} — Built with rum & code.{" "}
          <span
            className="cursor-pointer transition-all duration-300 hover:text-[var(--color-gold)]"
            onMouseEnter={() => setSavvy(true)}
            onMouseLeave={() => setSavvy(false)}
            id="savvy-easter-egg"
          >
            {savvy ? "Savvy? 🏴‍☠️" : "⚓"}
          </span>
        </p>
      </div>
    </footer>
  );
}
