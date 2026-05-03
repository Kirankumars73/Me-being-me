# ⚓ Portfolio Plan — "Jack of All, Master of None"
> *A cinematic, scroll-driven freelance portfolio with Jack Sparrow soul*

---

## 🎯 Goal
Attract high-quality freelance clients through an unforgettable, immersive web experience that communicates skill, personality, and professionalism — wrapped in a Jack Sparrow aesthetic.

---

## 👤 Target Audience
- Startups needing web/app development
- Businesses wanting creative digital experiences
- Agencies looking for freelance talent
- Individuals needing personal projects built

---

## 📄 Pages / Sections

### 1. **Hero / Landing**
- Full-screen cinematic intro
- Animated ocean / foggy ship background (WebGL or CSS)
- Name appears letter by letter with typewriter effect
- Quote fades in: *"Jack of all — Master of None"*
- Scroll-down cue: animated compass needle

### 2. **About Me**
- Parallax section revealing your face/avatar
- Rum-bottle / scroll unfurling animation for bio text
- Personality-forward copy — witty, confident, pirate-coded

### 3. **Skills**
- Skills shown as "loot" — each card flips like a coin
- Horizontal scroll ticker (infinite marquee) for tech stack
- Hover: each skill card "sways" like hanging lantern

### 4. **Projects / Work**
- Each project is a "voyage" — ship sailing into the card
- Scroll-triggered reveal: cards drift in from sea fog
- Click → full-screen project modal with video/screenshots
- Tags: tech used, outcome, client type

### 5. **Services**
- What you offer, listed as "The Pirate's Code"
- Each service item has an animated wax-seal icon
- Pricing tiers styled as ship ranks (Sailor / Captain / Admiral)

### 6. **Testimonials**
- "The Crew Speaks" — testimonials in parchment-style cards
- Auto-rotating carousel with fade transition

### 7. **Contact**
- Treasure map style section
- Form with animated send button (sends a "message in a bottle")
- Social links (GitHub, LinkedIn, etc.)
- **PayPal Contribute / Tip Jar** button (support the captain)

### 8. **Footer**
- Dark, foggy sea aesthetic
- "Savvy?" Easter egg on hover
- Copyright + nav links

---

## ⚙️ Technical Stack (Planned)
| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Animations | GSAP + ScrollTrigger |
| 3D / WebGL | Three.js (ocean, particles) |
| Styling | Tailwind CSS + custom CSS vars |
| Scroll Magic | Lenis (smooth scroll) |
| Fonts | Cinzel + IM Fell English (Google Fonts) |
| Icons | Lucide + custom SVGs |
| Contact Form | EmailJS or Resend |
| PayPal | PayPal Donate Button SDK |
| Deployment | Vercel |

---

## 🗂️ Folder Structure
```
/portfolio
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout + fonts
│   └── globals.css
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Services.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/
│   ├── animations.ts     # GSAP configs
│   └── data.ts           # Projects, skills data
├── public/
│   ├── assets/           # Images, textures
│   └── fonts/
├── plan.md
├── design.md
└── framework.md
```

---

## 📅 Build Phases
| Phase | Task | Est. Time |
|---|---|---|
| 1 | Setup: Next.js + Tailwind + GSAP | 1 day |
| 2 | Hero + scroll rig (Lenis + GSAP) | 2 days |
| 3 | About + Skills sections | 1 day |
| 4 | Projects section + modals | 2 days |
| 5 | Services + Contact + PayPal | 1 day |
| 6 | Polish, mobile, performance | 2 days |
| 7 | Deploy to Vercel | 0.5 day |

---

## ✅ Must-Haves Checklist
- [ ] Scroll-triggered animations on every section
- [ ] Page transition (curtain / fade between routes)
- [ ] Cursor: custom pirate compass cursor
- [ ] Mobile responsive (animations simplified on mobile)
- [ ] PayPal donate/contribute button
- [ ] Contact form with email delivery
- [ ] Dark mode only (pirate aesthetic demands it)
- [ ] Loading screen with animated ship/compass
- [ ] SEO meta tags + OG image
- [ ] GitHub link in nav
