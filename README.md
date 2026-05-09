<div align="center">

```
████████╗ █████╗ ███╗   ██╗████████╗██████╗  ██████╗ ██╗  ██╗
╚══██╔══╝██╔══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔═══██╗╚██╗██╔╝
   ██║   ███████║██╔██╗ ██║   ██║   ██████╔╝██║   ██║ ╚███╔╝ 
   ██║   ██╔══██║██║╚██╗██║   ██║   ██╔══██╗██║   ██║ ██╔██╗ 
   ██║   ██║  ██║██║ ╚████║   ██║   ██║  ██║╚██████╔╝██╔╝ ██╗
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝
```

### Your College Operating System

*Four years. One system. No wasted time.*

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/React_Three_Fiber-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://r3f.docs.pmnd.rs)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)

<br/>

> Built for engineering students at **Amrita Vishwa Vidyapeetham Chennai**  
> College email authentication · Microsoft 365 · CYS Batch 2026–2030

</div>

---

## The Concept

College is an ocean. Most students drown in it.

Tantrox is built around a single metaphor — **ocean depth** — mapped to your four years of engineering:

| Zone | Year | Palette | Feeling |
|------|------|---------|---------|
| 🌊 **Ocean Surface** | Year 1 | `#E8F4FD` · `#FFD700` | Warm, sun-drenched, everything is new |
| 🌀 **Twilight Zone** | Year 2 | `#0D3B5E` · `#4ECDC4` | Sunlight fading, finding your domain |
| ⚡ **Midnight Zone** | Year 3 | `#050810` · `#00D4FF` | No light reaches here. You navigate by your own glow |
| 🕳️ **The Abyss** | Year 4 | `#02020A` · `#FFD700` | The rarest creatures on earth live here |

As you scroll through the landing page, the entire UI transitions through all four zones in real-time. As you progress through college, your dashboard theme evolves to match your depth.

---

## Features

### Landing Page — 5-Act Scroll Journey
- **Act 0 · Hero** — 3D bioluminescent octopus (React Three Fiber), animated light rays, staggered Framer Motion entrance
- **Act 1 · Problem** — Two-column scroll-reveal layout
- **Act 2 · Modules** — 8 interactive tilt cards (vanilla-tilt) for each system module
- **Act 3 · Zone Scroll** — GSAP ScrollTrigger transitions the entire UI through all 4 ocean zones
- **Act 4 · Abyss CTA** — Pure black, gold glow, ambient particle field

### Core System — 8 Modules
| Module | Description |
|--------|-------------|
| 🗺️ **Year Roadmap** | Semester-by-semester plan for your academic year |
| 📚 **Curriculum Reality Check** | What the syllabus says vs. what industry needs |
| 🧠 **Skill Depth** | Quiz-driven depth assessment across technical domains |
| 🧭 **Expedition Board** | Project and hackathon tracker |
| 📡 **Mentor Sonar** | Find and connect with mentors in your field |
| 👤 **Profile** | Your Tantrox identity and progress |
| ⚙️ **Settings** | Preferences and configuration |

### Auth & Identity
- Microsoft 365 college email authentication (`@ch.students.amrita.edu`)
- Azure Active Directory — single-tenant (students only, no external sign-in)
- Supabase user profile with `academic_year`, `skill_depth`, `onboarding_complete`

### The Octopus
The mascot is a **bioluminescent deep-sea octopus** — white chrome dome, blue glowing eyes, orange tentacles. It lives in two places:
- **Landing hero** — full 3D canvas, reacts to hover with a spread animation, ambient bob and rotation
- **App shell** — tiny ambient floating widget, permanently visible bottom-right

Each of the 8 tentacles represents one of Tantrox's 8 modules.

---

## Tech Stack

```
Frontend          Next.js 14 (App Router) · TypeScript · Tailwind CSS
3D / Animation    React Three Fiber v8 · @react-three/drei v9 · @react-spring/three
Motion            Framer Motion v12 · GSAP ScrollTrigger · vanilla-tilt
Auth              NextAuth v5 (beta) · Microsoft Azure AD (MicrosoftEntraID)
Database          Supabase (PostgreSQL)
Typography        Syne ExtraBold (headings) · Space Grotesk (body) · JetBrains Mono (data)
Testing           Jest · React Testing Library · ts-jest · 14 tests
```

---

## Project Structure

```
tantrox/
│
├── app/                              # Next.js 14 App Router
│   ├── (landing)/                    # Public route group — no app shell
│   │   ├── layout.tsx                # Injects ZoneBackground + LandingNav
│   │   └── page.tsx                  # Assembles all 5 landing sections
│   │
│   ├── (app)/                        # Post-login route group — zone shell
│   │   ├── layout.tsx                # Auth guard + ZoneProvider + OctopusShell
│   │   ├── dashboard/page.tsx
│   │   ├── roadmap/page.tsx
│   │   ├── curriculum/page.tsx
│   │   ├── skill-depth/page.tsx
│   │   ├── expedition/page.tsx
│   │   ├── mentor-sonar/page.tsx
│   │   └── profile/page.tsx
│   │
│   ├── onboarding/page.tsx           # Post-signup onboarding flow
│   ├── api/auth/[...nextauth]/       # NextAuth v5 route handler
│   ├── globals.css                   # Zone CSS custom properties + utilities
│   └── layout.tsx                    # Root — Syne, Space Grotesk, JetBrains Mono
│
├── components/
│   ├── landing/                      # Landing page sections
│   │   ├── ZoneBackground.tsx        # GSAP scroll → live CSS var interpolation
│   │   ├── LandingNav.tsx            # Transparent → frosted glass on scroll
│   │   ├── HeroSection.tsx           # 3D octopus + light rays + headline
│   │   ├── ProblemSection.tsx        # Two-column problem reveal
│   │   ├── ModulesSection.tsx        # 8 tilt-enabled module cards
│   │   ├── ZoneScrollSection.tsx     # 4 zone cards scroll journey
│   │   └── FinalCTASection.tsx       # Abyss — black + gold
│   │
│   ├── octopus/                      # React Three Fiber octopus system
│   │   ├── OctopusMaterials.tsx      # Shared R3F material hooks
│   │   ├── TentacleSegment.tsx       # Single animated tentacle (tube + suction cups)
│   │   ├── OctopusBody.tsx           # Head + eyes + 8 tentacles + spring hover
│   │   ├── OctopusHero.tsx           # Full R3F canvas for landing hero
│   │   └── OctopusShell.tsx          # Tiny ambient octopus widget in app shell
│   │
│   ├── providers/
│   │   ├── SessionProvider.tsx       # NextAuth SessionProvider wrapper
│   │   └── ZoneProvider.tsx          # Zone context + CSS var injection by year
│   │
│   └── ui/
│       ├── GlowButton.tsx            # ghost / gold variants with Framer Motion
│       ├── ParticleField.tsx         # Canvas-based ambient particle system
│       └── ZoneBadge.tsx             # Year label with bioluminescent glow
│
├── lib/
│   ├── zones.ts                      # Zone palettes + interpolateZoneColors()
│   ├── auth.ts                       # NextAuth config — Azure AD + domain guard
│   ├── supabase.ts                   # Supabase browser client
│   └── supabase-server.ts            # Supabase server client (service role)
│
├── types/
│   ├── index.ts                      # All shared types — User, Zone, Module, etc.
│   └── next-auth.d.ts                # JWT module augmentation
│
├── __tests__/
│   ├── lib/zones.test.ts             # 10 tests — zone logic + color interpolation
│   └── components/ui/GlowButton.test.tsx
│
├── .env.example                      # Environment variable template
├── tailwind.config.ts                # Zone color tokens + custom font families
├── next.config.mjs                   # Transpile R3F packages
└── jest.config.ts                    # jsdom + path aliases + ts-jest
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- A Microsoft Azure AD app registration
- A Supabase project

### 1. Clone and install

```bash
git clone https://github.com/Lakshya0104/tantrox.git
cd tantrox
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=           # openssl rand -hex 32

AZURE_AD_CLIENT_ID=
AZURE_AD_CLIENT_SECRET=
AZURE_AD_TENANT_ID=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

COLLEGE_EMAIL_DOMAIN=ch.students.amrita.edu
```

### 3. Azure AD Setup

1. [Azure Portal](https://portal.azure.com) → Azure Active Directory → App Registrations → **New registration**
2. Name: `Tantrox` · Supported account types: **This organizational directory only**
3. Redirect URI: `http://localhost:3000/api/auth/callback/microsoft-entra-id`
4. Copy **Client ID** → `AZURE_AD_CLIENT_ID`
5. Copy **Tenant ID** → `AZURE_AD_TENANT_ID`
6. Certificates & Secrets → **New client secret** → copy value → `AZURE_AD_CLIENT_SECRET`

### 4. Supabase Schema

```sql
create table users (
  id                  text primary key,
  email               text unique not null,
  name                text,
  image               text,
  academic_year       int  default 1 check (academic_year between 1 and 4),
  skill_depth         text,
  onboarding_complete boolean default false,
  created_at          timestamptz default now()
);
```

### 5. Run

```bash
npm run dev
# → http://localhost:3000
```

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Production build
npm run start     # Start production server
npm test          # Run test suite (14 tests — Jest + RTL)
npx tsc --noEmit  # TypeScript type check
```

---

## Design System

### Zone CSS Variables

All theming runs through 5 CSS custom properties on `:root`, live-updated by scroll (landing) or by academic year (app shell):

```css
--zone-bg        /* Page background */
--zone-accent    /* Primary accent — buttons, borders, glows */
--zone-text      /* Body text */
--zone-glow      /* Text shadow / glow colour */
--zone-particle  /* Ambient particle colour */
```

### Typography

| Utility | Font | Weight | Usage |
|---------|------|--------|-------|
| `font-syne` | Syne | 800 ExtraBold | All headings, wordmark, zone labels |
| `font-space-grotesk` | Space Grotesk | 300–600 | Body text, UI copy, descriptions |
| `font-jetbrains-mono` | JetBrains Mono | 400–500 | Data displays, code, statistics |

---

## Roadmap

- [ ] Onboarding flow — 3-step year + interest selection
- [ ] Year Roadmap — full semester breakdown
- [ ] Curriculum Reality Check — syllabus vs. industry gap view
- [ ] Skill Depth — quiz engine with zone-mapped scoring
- [ ] Expedition Board — hackathon + project tracker
- [ ] Mentor Sonar — mentor discovery and outreach
- [ ] Mobile layout polish

---

<div align="center">

**Amrita Vishwa Vidyapeetham Chennai · CYS Batch 2026–2030**

*Navigate your ocean. One zone at a time.*

</div>
