# 🎨 Design System — Jack Sparrow Portfolio

> *Every pixel plundered with purpose.*

---

## 🎭 Design Philosophy
Cinematic. Dark. Weathered. Alive.
The site should feel like opening a treasure chest — every scroll reveals something new. Inspired by Active Theory's immersive transitions but rooted in a nautical, candlelit pirate world.

**3 Core Feelings:**
1. **Awe** — "This person built THIS?"
2. **Trust** — "They clearly know their craft"
3. **Adventure** — "I want to work with this person"

---

## 🎨 Color Palette

```
--color-bg:          #0A0804   /* Deep ship-hold black */
--color-surface:     #12100A   /* Dark aged wood */
--color-card:        #1C1710   /* Parchment shadow */
--color-border:      #3D3020   /* Worn leather */

--color-gold:        #C9973A   /* Pirate gold (primary accent) */
--color-gold-light:  #F0C060   /* Glowing gold (hover, highlights) */
--color-rum:         #8B3A0F   /* Deep rum red */
--color-sea:         #0D2B3E   /* Midnight ocean blue */
--color-fog:         #6B7B8D   /* Sea mist / secondary text */
--color-parchment:   #D4B896   /* Parchment text / headings */
--color-white:       #EDE8DF   /* Off-white, aged paper */
```

---

## 🔤 Typography

### Fonts
| Role | Font | Weight | Use |
|---|---|---|---|
| Display / Hero | `Cinzel Decorative` | 700, 900 | Name, section titles |
| Body / Quote | `IM Fell English` | 400, italic | Quotes, about text |
| UI / Labels | `Cinzel` | 400, 600 | Nav, labels, tags |
| Code / Tech | `JetBrains Mono` | 400 | Tech stack, code snippets |

### Scale
```
--text-xs:    0.75rem
--text-sm:    0.875rem
--text-base:  1rem
--text-lg:    1.25rem
--text-xl:    1.5rem
--text-2xl:   2rem
--text-3xl:   3rem
--text-hero:  clamp(3rem, 10vw, 8rem)   /* Hero name */
```

---

## 🖼️ Visual Language

### Textures & Overlays
- **Grain texture** overlay on all sections (subtle noise, 3–5% opacity)
- **Vignette** on full-screen sections (radial gradient, dark edges)
- **Parchment cards** — aged paper background with torn edge CSS borders
- **Fog/mist** — animated CSS gradient layers that drift slowly

### Imagery Style
- Dark, moody, desaturated with gold toning
- Ship silhouettes, compass roses, ropes, maps
- Particle systems for ocean spray / stars
- NO stock-photo faces — illustrations or WebGL-rendered scenes only

### Icons
- Custom SVG: compass, anchor, ship wheel, rum bottle, telescope, map
- Used as section separators and decorative elements
- Animated on scroll (rotate, drift, sway)

---

## ✨ Animation Design Language

### Principles
1. **Everything enters from the sea** — elements drift up from below, like surfacing
2. **Gold reveals on scroll** — underlines, borders glow gold as you pass
3. **Nothing snaps** — every transition eases with `power2.out` or `expo.out`
4. **Micro-interactions everywhere** — hover = life

---

### Animation Catalogue

#### 🌊 Scroll Animations (GSAP ScrollTrigger)
| Element | Animation | Trigger |
|---|---|---|
| Section headings | Clip-path reveal (bottom → top) | Enter viewport |
| Cards | Stagger fade + translateY(60px → 0) | Enter viewport |
| Skill badges | Scale 0.8 → 1 + blur out | Enter viewport |
| Dividers | Width 0 → 100% (gold line) | Enter viewport |
| About image | Parallax (moves slower than scroll) | Scroll progress |
| Background fog | Opacity shift per scroll position | Scroll progress |

#### 🖱️ Cursor
- Custom cursor: **compass needle** SVG
- On hover over links: compass spins 360° slowly
- On click: ripple effect (ink drop / cannonball splash)
- Trail effect: faint gold particles behind cursor

#### 🚪 Page / Section Transitions
- **Entry transition**: Black curtain wipes from left → right, then reveals page (like a ship sail unfurling)
- **Inter-section**: Subtle fog layer fades in/out between sections
- **Project modal open**: Scales up from center with depth blur on background
- **Project modal close**: Reverse — shrinks back, background unblurs

#### 🃏 Card Interactions
- **Skills cards**: On hover → card tilts (3D CSS perspective tilt, mouse-tracked)
- **Project cards**: On hover → ship "sails" in from bottom of card, text lifts
- **Service cards**: Wax seal animates on hover (stamp down effect)

#### 🔤 Text Animations
- **Hero name**: Each letter splits and flies in from random directions → assembles
- **Quote**: Typewriter effect, letter by letter, with cursor blink
- **Section subtitles**: Word-by-word fade stagger
- **Counter numbers**: Count up animation when in view

#### ⚓ Ambient / Idle Animations
- Hero ocean background: subtle wave shimmer (Three.js or CSS)
- Floating particles: slow upward drift (like embers or sea foam)
- Compass in nav: slowly rotates on idle
- Rope elements: gentle pendulum sway (CSS keyframe)
- Stars/bokeh: twinkling in hero background

---

## 📐 Layout System

### Grid
```css
/* Base container */
max-width: 1280px;
padding: 0 clamp(1.5rem, 5vw, 5rem);

/* Section spacing */
padding-top: clamp(5rem, 12vw, 10rem);
padding-bottom: clamp(5rem, 12vw, 10rem);
```

### Section Structure
Every section follows this rhythm:
```
[Eyebrow label — small caps, gold]
[Section Title — Cinzel Decorative, large]
[Divider — animated gold line]
[Content]
```

---

## 🧭 Navigation Design
- Fixed top nav, transparent → frosted-glass dark on scroll
- Logo: Custom compass SVG + name in Cinzel
- Links: Underline animates in from left on hover
- Mobile: Full-screen overlay menu with staggered link animation
- CTA button: "Hire the Captain" — gold border, glows on hover

---

## 📱 Responsive Strategy
| Breakpoint | Behavior |
|---|---|
| Mobile < 768px | Single column, animations simplified (no 3D tilt, no cursor) |
| Tablet 768–1024px | 2-col grid, scroll anims retained |
| Desktop > 1024px | Full experience, all animations active |

---

## 💳 Contact & PayPal Section Design
- **Map treasure** aesthetic — X marks the spot
- Form fields styled as parchment input boxes with quill-pen placeholder text
- Submit button: **"Send the Message in a Bottle"** — animates a bottle floating away
- PayPal block: **"Tip the Captain"** — gold coin icon, PayPal button styled to match theme
- Social links: Anchor icon row with hover scale + glow

---

## 🏴‍☠️ Loading Screen
- Full black screen
- Animated ship wheel spinning (SVG)
- Progress bar styled as a rope being pulled
- Fade out with curtain wipe once loaded
