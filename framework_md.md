# ⚙️ Framework & Technical Architecture

> *The ship's blueprints. Every rope, every plank, every cannon.*

---

## 🏗️ Core Stack

| Layer | Tool | Why |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | SSG for speed, routing, OG images |
| **Language** | TypeScript | Type safety, cleaner code |
| **Styling** | Tailwind CSS + CSS custom properties | Utility-first + theming |
| **Animation** | GSAP 3 + ScrollTrigger + SplitText | Industry gold standard for this level |
| **Smooth Scroll** | Lenis | Buttery scroll for GSAP sync |
| **3D / WebGL** | Three.js | Ocean hero, particles |
| **Post-processing** | @react-three/fiber + @react-three/drei | React wrapper for Three.js |
| **Fonts** | next/font (Google Fonts) | Cinzel, IM Fell English, JetBrains Mono |
| **Email** | Resend + react-email | Contact form delivery |
| **PayPal** | PayPal JS SDK (donate button) | Tip Jar / Contribute |
| **Icons** | Lucide React + custom SVGs | Clean + custom pirate icons |
| **Deployment** | Vercel | Edge network, instant preview |

---

## 📦 Package Installation

```bash
# Init project
npx create-next-app@latest portfolio --typescript --tailwind --app

cd portfolio

# Animation core
npm install gsap @gsap/react
npm install lenis

# 3D
npm install three @react-three/fiber @react-three/drei
npm install @types/three

# Email
npm install resend react-email

# Utilities
npm install clsx tailwind-merge
npm install lucide-react
npm install framer-motion   # Optional: for simpler micro-interactions
```

---

## 🗂️ Full Folder Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Root: fonts, Lenis, cursor, meta
│   ├── page.tsx                # Composes all sections
│   ├── globals.css             # CSS vars, base styles, animations
│   └── api/
│       └── contact/
│           └── route.ts        # API route for contact form (Resend)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed nav, scroll-aware
│   │   ├── Footer.tsx          # Dark sea footer
│   │   └── Cursor.tsx          # Custom compass cursor
│   │
│   ├── sections/
│   │   ├── Hero.tsx            # Full-screen, Three.js ocean, name anim
│   │   ├── About.tsx           # Parallax, bio reveal
│   │   ├── Skills.tsx          # Coin-flip cards, marquee ticker
│   │   ├── Projects.tsx        # Voyage cards + modal
│   │   ├── Services.tsx        # Pirate's Code list
│   │   ├── Testimonials.tsx    # Parchment carousel
│   │   └── Contact.tsx         # Treasure map form + PayPal
│   │
│   ├── ui/
│   │   ├── Button.tsx          # Gold pirate button variants
│   │   ├── Card.tsx            # Parchment card base
│   │   ├── SectionHeader.tsx   # Eyebrow + title + gold divider
│   │   ├── ProjectModal.tsx    # Full-screen project viewer
│   │   └── LoadingScreen.tsx   # Ship wheel loader
│   │
│   └── canvas/
│       ├── OceanScene.tsx      # Three.js hero background
│       └── Particles.tsx       # Floating particle system
│
├── lib/
│   ├── animations.ts           # Reusable GSAP configs/presets
│   ├── data.ts                 # Projects[], Skills[], Services[]
│   ├── fonts.ts                # next/font config
│   └── utils.ts                # clsx, helpers
│
├── hooks/
│   ├── useScrollProgress.ts    # Global scroll % hook
│   ├── useLenis.ts             # Lenis instance hook
│   └── useGSAP.ts              # GSAP context hook
│
├── public/
│   ├── textures/               # Parchment, grain, wood textures
│   ├── models/                 # .glb 3D models if any
│   ├── icons/                  # SVG pirate icons
│   └── og-image.png            # Open Graph preview image
│
├── styles/
│   └── animations.css          # Keyframe animations
│
├── plan.md
├── design.md
├── framework.md
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎬 Animation Architecture

### Lenis + GSAP Sync (Root Setup)
```typescript
// app/layout.tsx
'use client'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    return () => lenis.destroy()
  }, [])
  return <>{children}</>
}
```

### Reusable Animation Presets
```typescript
// lib/animations.ts
import { gsap } from 'gsap'

export const fadeUp = (el: Element, delay = 0) =>
  gsap.fromTo(el,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1, delay, ease: 'power2.out' }
  )

export const clipReveal = (el: Element) =>
  gsap.fromTo(el,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out' }
  )

export const staggerFadeUp = (els: Element[], stagger = 0.15) =>
  gsap.fromTo(els,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, stagger, duration: 0.9, ease: 'power2.out' }
  )
```

---

## 🌊 Three.js Ocean Hero Setup

```typescript
// components/canvas/OceanScene.tsx
import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function OceanPlane() {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (mesh.current) {
      const positions = mesh.current.geometry.attributes.position
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i)
        const z = positions.getZ(i)
        positions.setY(i,
          Math.sin(x * 0.5 + clock.elapsedTime) * 0.3 +
          Math.sin(z * 0.4 + clock.elapsedTime * 0.8) * 0.2
        )
      }
      positions.needsUpdate = true
    }
  })
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[30, 30, 60, 60]} />
      <meshStandardMaterial color="#0D2B3E" wireframe opacity={0.3} transparent />
    </mesh>
  )
}

export function OceanScene() {
  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 60 }}
      style={{ position: 'absolute', inset: 0 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} color="#C9973A" intensity={1} />
      <OceanPlane />
    </Canvas>
  )
}
```

---

## 📧 Contact Form API Route

```typescript
// app/api/contact/route.ts
import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, message } = await req.json()
  await resend.emails.send({
    from: 'portfolio@yourdomain.com',
    to: 'you@email.com',
    subject: `New message from ${name}`,
    html: `<p><b>From:</b> ${email}</p><p>${message}</p>`
  })
  return NextResponse.json({ success: true })
}
```

---

## 💰 PayPal Donate Integration

```tsx
// Inside Contact.tsx
useEffect(() => {
  const script = document.createElement('script')
  script.src = 'https://www.paypalobjects.com/donate/sdk/donate-sdk.js'
  script.setAttribute('data-pp-namespace', 'paypal')
  document.body.appendChild(script)
  script.onload = () => {
    window.paypal.Donation.Button({
      env: 'production',
      hosted_button_id: 'YOUR_BUTTON_ID',   // from PayPal dashboard
      style: { color: 'gold', label: 'donate', tagline: false }
    }).render('#paypal-donate-btn')
  }
}, [])

// In JSX:
// <div id="paypal-donate-btn" />
```

---

## 🌍 Environment Variables

```bash
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
```

---

## 🚀 Deployment (Vercel)

```bash
# Push to GitHub, then:
vercel --prod

# Or connect repo on vercel.com
# Add env vars in Vercel dashboard
# Auto-deploy on every git push
```

---

## ⚡ Performance Strategy

| Goal | Method |
|---|---|
| Fast initial load | Static generation (SSG), image optimization |
| Smooth 60fps | GSAP will-change hints, GPU-composited transforms only |
| No layout shift | Fixed dimensions on all media |
| Lazy 3D | Three.js loaded only after hero is visible |
| Mobile perf | Disable 3D + complex anims on `prefers-reduced-motion` or mobile UA |

---

## 🔍 SEO & Meta

```typescript
// app/layout.tsx
export const metadata = {
  title: 'YourName — Jack of All, Master of None',
  description: 'Freelance developer & designer. I build exceptional digital experiences.',
  openGraph: {
    images: ['/og-image.png'],
  },
}
```

---

## ✅ Pre-Launch Checklist
- [ ] All animations tested at 60fps on Chrome + Safari
- [ ] Mobile tested on real device (iOS + Android)
- [ ] Contact form sends email successfully
- [ ] PayPal donate button live and tested
- [ ] Lighthouse score > 90 (Performance, Accessibility, SEO)
- [ ] Custom domain connected on Vercel
- [ ] OG image renders correctly on social share
- [ ] GitHub link functional in nav
- [ ] `robots.txt` and `sitemap.xml` generated
