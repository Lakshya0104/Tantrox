# Tantrox — Landing Page & Scaffold Design Spec
**Date:** 2026-05-08  
**Scope:** Next.js 14 project scaffold + landing page  
**Target Launch:** August 2026, Amrita Vishwa Vidyapeetham Chennai (Student Induction)

---

## 1. Project Overview

Tantrox is a 4-year personalized college operating system for engineering students in India. The entire product is built on the **ocean depth metaphor** — academic year determines which ocean zone the student inhabits, and their skill depth is tracked independently on the same scale.

This spec covers:
- The Next.js 14 project scaffold (folder structure, config, global styles, font setup)
- The landing page (scroll-driven multi-zone experience)
- The mascot (3D octopus) design and behavior

---

## 2. The Mascot — Tantrox Octopus

### Visual Reference
White/chrome robotic dome head with visible circuit board through a transparent panel. Two large blue glowing circular eyes (LED-style). Eight organic tentacles — orange/amber colored with prominent suction cups. Bioluminescent blue glow emanates from the head and eye sockets. Background: dark underwater atmosphere.

### 3D Implementation (React Three Fiber)
- **Head:** Low-poly chrome sphere with a custom shader — metallic PBR material + animated emissive blue glow on the eye sockets. A slightly transparent "visor" section with a circuit-board texture behind it.
- **Eyes:** Two glowing spheres with an emissive cyan/blue material. Point lights positioned at each eye to cast glow onto surrounding geometry.
- **Tentacles:** 8 `TubeGeometry` paths following sine-wave curves. Orange/amber base color with suction cup discs spaced along each tube. Each tentacle has an independently animated sway using sine waves offset by index (no two tentacles sway in sync).
- **Bioluminescence:** Animated emissive intensity on tentacle material — pulses from 0.3 to 1.0 on a slow loop. Additive blending on a faint particle halo around the body.
- **Ambient behavior:** Slow vertical bob (body moves ±5px on Y). Tentacles sway outward/inward on a 3–5 second sine cycle. No mouse tracking.
- **On CTA hover:** All tentacles spread 15% wider + emissive intensity spikes briefly. Smooth spring animation via `useSpring` from `@react-spring/three`.
- **Post-login:** A smaller, ambient version of the octopus lives in the app shell — bottom-right corner, 80px, just the head + short tentacle stubs, pulsing slowly.

### Navigation Tentacles (Post-login App Shell)
The 8 tentacles map to the 8 app modules:
1. Dashboard
2. Year Roadmap
3. Curriculum Reality Check
4. Skill Depth
5. Expedition Board
6. Mentor Sonar
7. Profile
8. (Reserved / Settings)

In the post-login nav, tentacle labels appear on hover. The active tentacle glows brighter.

---

## 3. Four-Year Zone System

Each year maps to an ocean zone. The zone determines the entire UI palette, background texture, and emotional energy.

| Year | Zone | Base Palette | Atmosphere |
|------|------|-------------|------------|
| Year 1 | Ocean Surface | `#E8F4FD`, `#87CEEB`, `#F0E68C`, `#FFD700` | Light rays, warm, sun-drenched |
| Year 2 | Twilight Zone | `#0D3B5E`, `#1A6B8A`, `#20B2AA`, `#4ECDC4` | Fading light, bioluminescence emerging |
| Year 3 | Midnight Zone | `#050810`, `#00D4FF`, `#7C3AED`, `#FF6B35` | Full dark, electric cyan + violet glows |
| Year 4 | The Abyss | `#02020A`, `#FFD700`, `#FFFFFF`, `#C0C0C0` | Pure black, gold/silver bioluminescent accents |

**Zone selection:** Set during onboarding (Step 1). Stored in Supabase user profile. The entire app shell re-themes based on this value via CSS custom properties injected at the layout level.

**Skill Depth** is a separate axis — Surface / Sunlight Zone / Twilight Zone / Midnight Zone / Abyss — determined by quiz, stored separately, displayed alongside academic year on dashboard.

---

## 4. Landing Page — Scroll Journey (5 Acts)

The landing page is a single continuous scroll. Background color, particle system, and typography color interpolate in real-time based on scroll progress using GSAP ScrollTrigger + CSS custom properties. Nothing is static — every element either animates in, pulses, or reacts to scroll.

### Act 0 — Hero (Year 1 / Surface palette)
**Full viewport height.**
- Background: animated CSS gradient shifting between `#E8F4FD` → `#87CEEB`. Animated SVG light-ray beams (crepuscular rays) in the background layer using CSS keyframe animation.
- Center: React Three Fiber canvas with the Tantrox octopus. Octopus is the dominant element — takes up ~40% of viewport width.
- Above octopus: Tantrox wordmark in Syne ExtraBold, white with a subtle gold glow.
- Below octopus: headline `"Four years. One system. No wasted time."` in Syne ExtraBold, large.
- Below headline: one-line subtext in Space Grotesk — `"The college operating system that knows your year, your level, and exactly what to do next."`
- CTA button: `"Start Your Dive"` — pill shape, gold border, transparent fill, Syne font. On hover: fills gold, slight scale-up via Framer Motion spring.
- Floating ambient particles: 60–80 small white dots drifting upward slowly (Three.js `Points` layer behind octopus).
- Scroll indicator: animated chevron at bottom center, fades in after 2s.

### Act 1 — The Problem (Surface → beginning cool shift)
**~100vh.**
- Two-column layout. Left: `"What college gives you"` — list of syllabus topics. Right: `"What the world expects"` — list of real skills. Each item reveals on scroll with Framer Motion `viewport` trigger.
- A thin horizontal separator line between columns that draws itself on scroll (SVG stroke animation).
- Background: `#87CEEB` cooling toward `#1A6B8A`. The transition is gradual.
- Headline: `"You're expected to do two jobs at once."` in Syne ExtraBold.
- Subtext: one paragraph about the broken two-job problem. Space Grotesk, slightly muted color.

### Act 2 — The Solution / Modules (Twilight Zone)
**~120vh.**
- Background: deep teals `#0D3B5E` → `#1A6B8A`. Bioluminescent particle color shifts from white to teal.
- The octopus reappears as a large background watermark (low opacity, ~15%), tentacles extending outward — each tentacle tip points to a floating module card.
- 8 module cards arranged in two rows of 4, staggered entrance animation via Framer Motion. Each card: dark background with teal border glow, module name in Syne, one-line description in Space Grotesk.
- Headline: `"One system. Eight modules. Everything you actually need."` 

### Act 3 — The Four Zones (Midnight → Abyss transition)
**~200vh — the centerpiece scroll experience.**
- This is where all four zones are displayed sequentially as the user scrolls.
- The background transitions: `Surface (bright)` → `Twilight (deep teal)` → `Midnight (near black + cyan glow)` → `Abyss (pure black + gold)`.
- Each zone gets a `~50vh` pinned section. As it enters the viewport:
  - A full-width atmospheric card slides in from the right.
  - Card shows: Year number, Zone name, one-line emotional description, palette swatches as glowing circles, one sentence about what that year demands.
  - The background behind the card fully shifts to that zone's palette.
  - Bioluminescent particles change color to match the zone.
- GSAP ScrollTrigger `pin: true` on a wrapper — creates the effect of traveling through depth.
- Typography color inverts as needed — dark text on light zones, light text on dark zones.
- Year 3 (Midnight Zone) gets special treatment: electric cyan particles + a faint violet radial gradient bloom behind the card (this is the hero palette).

### Act 4 — Final CTA (The Abyss)
**~80vh.**
- Background: `#02020A` — pure black.
- A single line of gold bioluminescent text centered: `"The rarest creatures live at the bottom."` Syne ExtraBold. Gold glow pulse animation.
- Below: `"Start your descent."` Space Grotesk, white, smaller.
- CTA button repeated — same style as hero.
- Footer below: `Amrita Vishwa Vidyapeetham Chennai · CYS Batch 2026–2030` in JetBrains Mono, very small, muted gold.

---

## 5. Navigation Header

Fixed, full-width, `z-index: 50`.

- **On hero (Act 0):** Fully transparent background. Left: Tantrox wordmark (Syne ExtraBold, white). Right: `"Start Your Dive"` ghost button (white border, transparent fill).
- **On scroll (Acts 1–4):** Background transitions to `rgba(5, 8, 16, 0.85)` with `backdrop-filter: blur(12px)` — frosted dark glass. The wordmark gets a subtle gold glow. CTA button shifts to gold fill.
- No additional nav items on the landing page.
- After login (app shell): header expands to include the octopus icon (small, left of wordmark) and the zone badge showing the user's current year zone.

---

## 6. Authentication

**Provider:** Microsoft Azure AD via NextAuth.js  
**Constraint:** Only college Microsoft 365 email IDs are accepted (`@ch.students.amrita.edu` — Amrita Chennai campus domain, configurable via env).  
**Flow:**
1. User clicks "Start Your Dive"
2. Microsoft OAuth popup/redirect (NextAuth `/api/auth/signin`)
3. On successful auth, check if user profile exists in Supabase
4. If new user → redirect to `/onboarding` (3-step flow)
5. If existing user → redirect to `/dashboard`
**Profile creation:** On first login, create a Supabase `users` record with: `id`, `email`, `microsoft_id`, `display_name`, `created_at`. Academic year, archetype, and skill depth populated during onboarding.

---

## 7. Animation System

**Rule: Nothing is static. Every element either enters, pulses, or reacts to scroll.**

- **Page entry:** Framer Motion `AnimatePresence` on route changes. Ocean-zone-aware page transition — opacity fade + slight Y translate.
- **Scroll reveals:** Framer Motion `whileInView` with `viewport={{ once: true, margin: "-100px" }}` for all content sections.
- **Stagger:** Card groups use Framer Motion `staggerChildren: 0.1` on parent variants.
- **Ambient pulses:** Bioluminescent elements use `animate={{ opacity: [0.6, 1, 0.6] }}` with `repeat: Infinity` and varying durations (2s–5s) to avoid synchronization.
- **Scroll-driven background:** GSAP ScrollTrigger updates CSS custom properties `--zone-bg`, `--zone-accent`, `--zone-text` as the user scrolls. All themed elements consume these variables — background, borders, glow colors update simultaneously.
- **Card hover:** Vanilla-tilt.js on feature cards — 15° max tilt, perspective 1000, `glare: true` with a bioluminescent teal glare.
- **Three.js render:** The R3F canvas uses `frameloop="demand"` for off-screen efficiency, switches to `"always"` while canvas is in viewport via IntersectionObserver.

---

## 8. Typography

| Use | Font | Weight | Notes |
|-----|------|--------|-------|
| Display headings, CTA | Syne | ExtraBold (800) | Loaded via `next/font/google` |
| Body text, descriptions | Space Grotesk | Regular (400), Medium (500) | Loaded via `next/font/google` |
| Data, code, zone labels | JetBrains Mono | Regular (400) | Loaded via `next/font/google` |

No Inter. No Roboto. No system fonts.

---

## 9. Project Scaffold Structure

```
tantrox/
├── app/
│   ├── (landing)/
│   │   ├── page.tsx              # Landing page
│   │   └── layout.tsx            # Landing-specific layout (no app shell)
│   ├── (app)/
│   │   ├── layout.tsx            # App shell (post-login: octopus nav, zone theming)
│   │   ├── dashboard/page.tsx
│   │   ├── roadmap/page.tsx
│   │   ├── curriculum/page.tsx
│   │   ├── skill-depth/page.tsx
│   │   ├── expedition/page.tsx
│   │   ├── mentor-sonar/page.tsx
│   │   └── profile/page.tsx
│   ├── onboarding/
│   │   └── page.tsx              # 3-step onboarding (no reload between steps)
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/route.ts
│   ├── globals.css               # CSS custom properties, zone variables, base styles
│   └── layout.tsx                # Root layout (fonts, providers)
├── components/
│   ├── octopus/
│   │   ├── OctopusHero.tsx       # Full 3D hero scene
│   │   ├── OctopusShell.tsx      # Small ambient app-shell variant
│   │   └── OctopusMaterials.tsx  # Shared shaders/materials
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── ModulesSection.tsx
│   │   ├── ZoneScrollSection.tsx # The 4-zone scroll experience
│   │   └── FinalCTASection.tsx
│   ├── ui/
│   │   ├── ZoneBackground.tsx    # Scroll-driven background manager
│   │   ├── ParticleField.tsx     # Three.js ambient particles
│   │   ├── GlowButton.tsx        # Reusable CTA button
│   │   └── ZoneBadge.tsx         # Year zone label badge
│   └── providers/
│       ├── SessionProvider.tsx
│       └── ZoneProvider.tsx      # Zone context (CSS var injection)
├── lib/
│   ├── supabase.ts
│   ├── auth.ts                   # NextAuth config
│   └── zones.ts                  # Zone palette constants + utilities
├── types/
│   └── index.ts
├── public/
│   └── fonts/                    # Fallback if Google Fonts unavailable
├── docs/
│   └── superpowers/specs/
│       └── 2026-05-08-tantrox-landing-scaffold-design.md
├── .env.local                    # NEXTAUTH_SECRET, AZURE_AD_*, SUPABASE_*
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 10. Tech Stack (Confirmed)

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + CSS custom properties for zone theming |
| 3D | React Three Fiber + `@react-three/drei` |
| Animation | Framer Motion + GSAP ScrollTrigger |
| Card interactions | Vanilla-tilt.js |
| Auth | NextAuth.js v5 + Microsoft Azure AD provider |
| Database | Supabase (Postgres) |
| Language | TypeScript throughout |
| Fonts | `next/font/google` — Syne, Space Grotesk, JetBrains Mono |

---

## 11. Environment Variables Required

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generated>
AZURE_AD_CLIENT_ID=<from Azure app registration>
AZURE_AD_CLIENT_SECRET=<from Azure app registration>
AZURE_AD_TENANT_ID=<college tenant>
NEXT_PUBLIC_SUPABASE_URL=<supabase project url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase anon key>
SUPABASE_SERVICE_ROLE_KEY=<supabase service role>
COLLEGE_EMAIL_DOMAIN=ch.students.amrita.edu
```

---

## 12. Out of Scope for This Spec

- FastAPI backend (syllabus PDF processing)
- Onboarding flow (Step 1–3)
- Dashboard, Roadmap, and all inner app pages
- Expedition crew-builder real-time features
- Mentor Sonar matching logic

These are separate specs and implementation cycles.
