// ═══════════════════════════════════════
// 🏴‍☠️ PORTFOLIO DATA — All Content
// ═══════════════════════════════════════

export interface Skill {
  name: string;
  icon: string;
  category: "frontend" | "backend" | "tools" | "design";
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  clientType: string;
  outcome: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  tier: "sailor" | "captain" | "admiral";
  price: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

// ═══ SKILLS ═══
export const skills: Skill[] = [
  { name: "React", icon: "⚛️", category: "frontend" },
  { name: "Next.js", icon: "▲", category: "frontend" },
  { name: "TypeScript", icon: "📘", category: "frontend" },
  { name: "JavaScript", icon: "⚡", category: "frontend" },
  { name: "HTML5", icon: "🌐", category: "frontend" },
  { name: "CSS3", icon: "🎨", category: "frontend" },
  { name: "Tailwind CSS", icon: "💨", category: "frontend" },
  { name: "Three.js", icon: "🎲", category: "frontend" },
  { name: "GSAP", icon: "✨", category: "frontend" },
  { name: "Node.js", icon: "🟢", category: "backend" },
  { name: "Express", icon: "🚂", category: "backend" },
  { name: "Python", icon: "🐍", category: "backend" },
  { name: "Firebase", icon: "🔥", category: "backend" },
  { name: "MongoDB", icon: "🍃", category: "backend" },
  { name: "PostgreSQL", icon: "🐘", category: "backend" },
  { name: "REST APIs", icon: "🔗", category: "backend" },
  { name: "Git", icon: "📦", category: "tools" },
  { name: "VS Code", icon: "💻", category: "tools" },
  { name: "Figma", icon: "🖼️", category: "design" },
  { name: "Vercel", icon: "🚀", category: "tools" },
];

// ═══ TECH STACK MARQUEE ═══
export const techStack = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js",
  "Python", "Three.js", "GSAP", "Tailwind CSS", "Firebase",
  "MongoDB", "PostgreSQL", "Figma", "Git", "Vercel",
  "HTML5", "CSS3", "Express", "REST APIs", "VS Code",
];

// ═══ PROJECTS ═══
export const projects: Project[] = [
  {
    id: "digital-yearbook",
    title: "Digital Yearbook",
    tagline: "A living memory for the class of '26",
    description:
      "A full-featured digital yearbook application with user profiles, photo galleries, event pages, private messaging, and a collaborative memory wall. Built with React, Firebase, and ImageKit for optimized media delivery.",
    image: "/projects/yearbook.webp",
    tags: ["React", "Firebase", "ImageKit", "GSAP"],
    liveUrl: "https://github.com/Kirankumars73",
    githubUrl: "https://github.com/Kirankumars73",
    clientType: "Personal Project",
    outcome: "500+ users, 2000+ photos uploaded",
  },
  {
    id: "ecommerce-platform",
    title: "Coastal Commerce",
    tagline: "Where the seas of shopping meet smooth UX",
    description:
      "A modern e-commerce platform with real-time inventory, stripe payments, admin dashboard, and beautiful product pages with 3D product viewers.",
    image: "/projects/ecommerce.webp",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    liveUrl: "https://github.com/Kirankumars73",
    githubUrl: "https://github.com/Kirankumars73",
    clientType: "Startup Client",
    outcome: "30% increase in conversion rate",
  },
  {
    id: "portfolio-3d",
    title: "Immersive Portfolio",
    tagline: "A voyage through creativity",
    description:
      "An interactive 3D portfolio experience featuring WebGL scenes, scroll-driven storytelling, and cinematic transitions. The very site you're exploring right now.",
    image: "/projects/portfolio.webp",
    tags: ["Next.js", "Three.js", "GSAP", "Lenis"],
    liveUrl: "https://github.com/Kirankumars73",
    githubUrl: "https://github.com/Kirankumars73",
    clientType: "Personal Project",
    outcome: "Showcase of creative development skills",
  },
  {
    id: "task-manager",
    title: "Captain's Log",
    tagline: "Every voyage needs a plan",
    description:
      "A productivity application with kanban boards, calendar integration, team collaboration features, and real-time sync across devices.",
    image: "/projects/taskmanager.webp",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    liveUrl: "https://github.com/Kirankumars73",
    githubUrl: "https://github.com/Kirankumars73",
    clientType: "Freelance Client",
    outcome: "Used daily by 50+ team members",
  },
];

// ═══ SERVICES ═══
export const services: Service[] = [
  {
    title: "The Sailor",
    description: "Perfect for small projects and landing pages",
    icon: "⚓",
    tier: "sailor",
    price: "Starting at $500",
    features: [
      "Single page website",
      "Responsive design",
      "Basic animations",
      "Contact form",
      "SEO optimization",
      "2 rounds of revisions",
    ],
  },
  {
    title: "The Captain",
    description: "Full-featured web applications and complex sites",
    icon: "🧭",
    tier: "captain",
    price: "Starting at $2,000",
    features: [
      "Multi-page application",
      "Custom animations & interactions",
      "Database integration",
      "Authentication system",
      "Admin dashboard",
      "API development",
      "5 rounds of revisions",
      "30 days of support",
    ],
  },
  {
    title: "The Admiral",
    description: "Enterprise-grade solutions and ongoing partnerships",
    icon: "👑",
    tier: "admiral",
    price: "Custom Quote",
    features: [
      "Full-stack application",
      "3D / WebGL experiences",
      "Real-time features",
      "Payment integration",
      "Cloud architecture",
      "Performance optimization",
      "Unlimited revisions",
      "90 days of support",
      "Priority communication",
    ],
  },
];

// ═══ TESTIMONIALS ═══
export const testimonials: Testimonial[] = [
  {
    name: "Alex Morgan",
    role: "Startup Founder",
    text: "Working with this developer was like finding buried treasure. The attention to detail and creative solutions exceeded all expectations. Our conversion rate jumped 30% after the redesign.",
    avatar: "AM",
  },
  {
    name: "Sarah Chen",
    role: "Product Manager at TechCo",
    text: "The most talented freelancer I've worked with. They turned our vague ideas into a polished, performant application that our users love. Communication was flawless throughout.",
    avatar: "SC",
  },
  {
    name: "James Rodriguez",
    role: "Creative Director",
    text: "Incredible sense of design and motion. The animations and interactions brought our brand to life in ways we didn't think were possible on the web. Truly next-level work.",
    avatar: "JR",
  },
  {
    name: "Emily Watson",
    role: "Small Business Owner",
    text: "From concept to launch in just two weeks. Professional, responsive, and delivered exactly what was promised — and then some. My website has been a game changer for my business.",
    avatar: "EW",
  },
];

// ═══ NAV LINKS ═══
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Voyages", href: "#projects" },
  { label: "Code", href: "#services" },
  { label: "Crew", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

// ═══ SOCIAL LINKS ═══
export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Kirankumars73", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/kiran-kumar-s-957329257/", icon: "linkedin" },
  { name: "Instagram", url: "https://www.instagram.com/kiran__kumar_s_/", icon: "instagram" },
];
