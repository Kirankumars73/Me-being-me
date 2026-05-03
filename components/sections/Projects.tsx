"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects, type Project } from "@/lib/data";
import { ExternalLink, X } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (modalRef.current) {
      gsap.fromTo(modalRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
    }
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleClose = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current, { scale: 0.9, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: onClose });
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={handleClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div ref={modalRef} className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-sm" style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-4 right-4 z-10 text-[var(--color-fog)] hover:text-[var(--color-gold)] transition-colors" aria-label="Close modal"><X size={24} /></button>
        <div className="w-full aspect-video" style={{ background: "linear-gradient(135deg, var(--color-sea), var(--color-card))" }}>
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">🚢</span>
          </div>
        </div>
        <div className="p-8">
          <p className="eyebrow mb-2">{project.clientType}</p>
          <h3 className="text-2xl mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--color-parchment)" }}>{project.title}</h3>
          <p className="italic mb-4" style={{ color: "var(--color-gold)", fontFamily: "var(--font-body)" }}>{project.tagline}</p>
          <p className="mb-6 leading-relaxed" style={{ color: "var(--color-white)", opacity: 0.85 }}>{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-sm tracking-wider uppercase" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", color: "var(--color-gold)", fontFamily: "var(--font-mono)" }}>{tag}</span>
            ))}
          </div>
          <p className="text-sm mb-6" style={{ color: "var(--color-fog)" }}>📊 {project.outcome}</p>
          <div className="flex gap-4">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold text-xs py-2 px-4 inline-flex items-center gap-2"><ExternalLink size={14} /> Live Site</a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-gold text-xs py-2 px-4 inline-flex items-center gap-2"><GithubIcon size={14} /> Source</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".project-card");
        gsap.fromTo(cards, { opacity: 0, y: 60 }, {
          opacity: 1, y: 0, stagger: 0.15, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section relative" id="projects">
      <div className="fog-layer opacity-20" />
      <div className="container relative z-10">
        <SectionHeader eyebrow="The Voyages" title="Featured Projects" />
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="project-card card-pirate cursor-pointer group" onClick={() => setSelectedProject(project)} id={`project-${project.id}`}>
              <div className="aspect-video mb-4 rounded-sm overflow-hidden relative" style={{ background: "linear-gradient(135deg, var(--color-sea), var(--color-card))" }}>
                <div className="w-full h-full flex items-center justify-center transition-transform duration-700 group-hover:scale-110">
                  <span className="text-5xl">🚢</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card)] to-transparent opacity-60" />
              </div>
              <p className="eyebrow text-[10px] mb-1">{project.clientType}</p>
              <h3 className="text-xl mb-1 transition-colors duration-300 group-hover:text-[var(--color-gold)]" style={{ fontFamily: "var(--font-heading)", color: "var(--color-parchment)" }}>{project.title}</h3>
              <p className="text-sm italic mb-3" style={{ color: "var(--color-fog)", fontFamily: "var(--font-body)" }}>{project.tagline}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-sm tracking-wider uppercase" style={{ background: "rgba(201,151,58,0.08)", border: "1px solid rgba(201,151,58,0.2)", color: "var(--color-gold)", fontFamily: "var(--font-mono)" }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
