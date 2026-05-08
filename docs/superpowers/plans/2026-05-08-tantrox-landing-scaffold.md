# Tantrox — Landing Page & Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the Tantrox Next.js 14 project and build the full landing page — a scroll-driven 5-act ocean depth journey with a 3D bioluminescent octopus hero, GSAP zone transitions, and Microsoft Azure AD auth.

**Architecture:** Next.js 14 App Router with route groups — `(landing)` for the public page with no app shell, `(app)` for post-login pages with zone-aware shell, and `onboarding` outside both. Zone theming runs via CSS custom properties injected by ZoneProvider. The 3D octopus is built in React Three Fiber and appears both as the landing hero and as a persistent ambient element in the app shell.

**Tech Stack:** Next.js 14, Tailwind CSS, React Three Fiber + Drei, @react-spring/three, Framer Motion, GSAP ScrollTrigger, vanilla-tilt, NextAuth v5 (Microsoft Azure AD), Supabase (Postgres), TypeScript

---

## File Map

| File | Responsibility |
|------|---------------|
| `app/layout.tsx` | Root layout — fonts, providers, SessionProvider |
| `app/(landing)/layout.tsx` | Landing-only layout — no app shell, transparent header |
| `app/(landing)/page.tsx` | Assembles all 5 landing sections |
| `app/(app)/layout.tsx` | Post-login shell — zone theming, OctopusShell, nav |
| `app/(app)/dashboard/page.tsx` | Placeholder dashboard |
| `app/(app)/roadmap/page.tsx` | Placeholder roadmap |
| `app/(app)/curriculum/page.tsx` | Placeholder curriculum |
| `app/(app)/skill-depth/page.tsx` | Placeholder skill depth |
| `app/(app)/expedition/page.tsx` | Placeholder expedition |
| `app/(app)/mentor-sonar/page.tsx` | Placeholder mentor sonar |
| `app/(app)/profile/page.tsx` | Placeholder profile |
| `app/onboarding/page.tsx` | Placeholder onboarding (3 steps) |
| `app/api/auth/[...nextauth]/route.ts` | NextAuth v5 route handler |
| `app/globals.css` | CSS custom properties, zone vars, base reset |
| `lib/zones.ts` | Zone palette constants, helpers |
| `lib/auth.ts` | NextAuth v5 config (Microsoft Azure AD + email domain check) |
| `lib/supabase.ts` | Supabase browser client |
| `lib/supabase-server.ts` | Supabase server client (service role) |
| `types/index.ts` | AcademicYear, Zone, ZoneConfig, User types |
| `components/providers/ZoneProvider.tsx` | Context — reads user year, injects CSS vars |
| `components/providers/SessionProvider.tsx` | NextAuth SessionProvider wrapper |
| `components/ui/GlowButton.tsx` | Reusable animated CTA button |
| `components/ui/ZoneBadge.tsx` | Year zone label badge with glow |
| `components/ui/ParticleField.tsx` | Three.js ambient particle system |
| `components/octopus/OctopusMaterials.tsx` | Shared R3F materials hook |
| `components/octopus/TentacleSegment.tsx` | Single animated tentacle mesh |
| `components/octopus/OctopusBody.tsx` | Full octopus mesh (head + eyes + tentacles) |
| `components/octopus/OctopusHero.tsx` | R3F Canvas scene for landing hero |
| `components/octopus/OctopusShell.tsx` | Tiny ambient octopus for app shell |
| `components/landing/LandingNav.tsx` | Fixed header — transparent → frosted glass on scroll |
| `components/landing/HeroSection.tsx` | Act 0 — octopus, headline, CTA |
| `components/landing/ProblemSection.tsx` | Act 1 — two-job problem |
| `components/landing/ModulesSection.tsx` | Act 2 — 8 module cards |
| `components/landing/ZoneScrollSection.tsx` | Act 3 — GSAP-pinned 4-zone scroll |
| `components/landing/FinalCTASection.tsx` | Act 4 — abyss CTA |
| `components/landing/ZoneBackground.tsx` | Scroll-driven CSS var updater |
| `tailwind.config.ts` | Extended with zone color tokens |
| `next.config.ts` | Transpile packages, SVGR |
| `jest.config.ts` | Jest + jsdom + path aliases |
| `jest.setup.ts` | RTL matchers, Three.js mock |
| `.env.local` | All env vars (not committed) |
| `.env.example` | Template with all keys, no values |

---

## Task 1: Initialize Next.js 14 Project

**Files:**
- Create: project root (run from `c:/Users/Lakshya/PROJECTS/Tantrox`)

- [ ] **Step 1: Scaffold Next.js 14 with App Router**

Run from `c:/Users/Lakshya/PROJECTS/Tantrox`:
```bash
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm
```
When prompted:
- Would you like to use `src/` directory? → **No**
- Would you like to use App Router? → **Yes**
- Would you like to customize import alias? → **Yes**, keep `@/*`

- [ ] **Step 2: Verify scaffold**

```bash
npm run dev
```
Expected: Server starts on `http://localhost:3000`. Default Next.js page visible. Stop the server (`Ctrl+C`).

- [ ] **Step 3: Remove default boilerplate**

Delete these files:
```bash
rm app/page.tsx app/globals.css public/vercel.svg public/next.svg
```

- [ ] **Step 4: Commit**

```bash
git init
git add .
git commit -m "chore: initialize Next.js 14 scaffold"
```

---

## Task 2: Install All Dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install production dependencies**

```bash
npm install three @react-three/fiber @react-three/drei @react-spring/three framer-motion gsap @supabase/supabase-js next-auth@beta @auth/core vanilla-tilt
```

- [ ] **Step 2: Install type definitions**

```bash
npm install -D @types/three @types/gsap jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom @types/jest ts-jest
```

- [ ] **Step 3: Verify installs**

```bash
npm ls three framer-motion gsap next-auth @supabase/supabase-js 2>/dev/null | head -20
```
Expected: All packages listed without errors.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install all production and dev dependencies"
```

---

## Task 3: Configure Tailwind with Zone Color Tokens

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `next.config.ts`

- [ ] **Step 1: Write Tailwind config**

Replace `tailwind.config.ts` entirely:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        grotesk: ['var(--font-space-grotesk)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      colors: {
        zone: {
          bg: 'var(--zone-bg)',
          accent: 'var(--zone-accent)',
          text: 'var(--zone-text)',
          glow: 'var(--zone-glow)',
          particle: 'var(--zone-particle)',
        },
        surface: {
          bg: '#E8F4FD',
          accent: '#FFD700',
          text: '#0D3B5E',
          glow: '#F0E68C',
        },
        twilight: {
          bg: '#0D3B5E',
          accent: '#4ECDC4',
          text: '#E8F4FD',
          glow: '#20B2AA',
        },
        midnight: {
          bg: '#050810',
          accent: '#00D4FF',
          text: '#E8F4FD',
          glow: '#7C3AED',
        },
        abyss: {
          bg: '#02020A',
          accent: '#FFD700',
          text: '#FFFFFF',
          glow: '#FFD700',
        },
      },
      animation: {
        'bob': 'bob 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'ray': 'ray 8s ease-in-out infinite',
        'particle-drift': 'particleDrift 6s ease-in-out infinite',
        'chevron-bounce': 'chevronBounce 1.5s ease-in-out infinite',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(1px)' },
        },
        ray: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleX(1)' },
          '50%': { opacity: '0.6', transform: 'scaleX(1.1)' },
        },
        particleDrift: {
          '0%': { transform: 'translateY(0px) translateX(0px)', opacity: '0.4' },
          '50%': { transform: 'translateY(-20px) translateX(5px)', opacity: '0.8' },
          '100%': { transform: 'translateY(-40px) translateX(-3px)', opacity: '0' },
        },
        chevronBounce: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.5' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: Write next.config.ts**

Replace `next.config.ts` entirely:
```typescript
import type { NextConfig } from 'next'

const config: NextConfig = {
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  experimental: {
    optimizePackageImports: ['framer-motion', 'gsap'],
  },
}

export default config
```

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts next.config.ts
git commit -m "chore: configure Tailwind zone tokens and Next.js transpile"
```

---

## Task 4: Set Up Jest Testing Infrastructure

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Modify: `package.json` (add test script)

- [ ] **Step 1: Write jest.config.ts**

```typescript
// jest.config.ts
import type { Config } from 'jest'

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  testMatch: ['**/__tests__/**/*.test.(ts|tsx)'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
}

export default config
```

- [ ] **Step 2: Write jest.setup.ts**

```typescript
import '@testing-library/jest-dom'

// Mock ResizeObserver (used by Three.js canvas)
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})
```

- [ ] **Step 3: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 4: Install identity-obj-proxy**

```bash
npm install -D identity-obj-proxy
```

- [ ] **Step 5: Verify Jest runs**

```bash
npx jest --passWithNoTests
```
Expected: `Test Suites: 0 passed, 0 total` — no failures.

- [ ] **Step 6: Commit**

```bash
git add jest.config.ts jest.setup.ts package.json package-lock.json
git commit -m "chore: add Jest + RTL testing infrastructure"
```

---

## Task 5: Zone System (`lib/zones.ts`)

**Files:**
- Create: `lib/zones.ts`
- Create: `__tests__/lib/zones.test.ts`

- [ ] **Step 1: Write failing tests**

Create `__tests__/lib/zones.test.ts`:
```typescript
import { getZoneConfig, yearToZone, ZONES, interpolateZoneColors } from '@/lib/zones'

describe('getZoneConfig', () => {
  it('returns surface config for year 1', () => {
    const config = getZoneConfig(1)
    expect(config.zone).toBe('surface')
    expect(config.label).toBe('Ocean Surface')
    expect(config.colors.bg).toBe('#E8F4FD')
    expect(config.colors.accent).toBe('#FFD700')
  })

  it('returns twilight config for year 2', () => {
    const config = getZoneConfig(2)
    expect(config.zone).toBe('twilight')
    expect(config.colors.bg).toBe('#0D3B5E')
  })

  it('returns midnight config for year 3', () => {
    const config = getZoneConfig(3)
    expect(config.zone).toBe('midnight')
    expect(config.colors.bg).toBe('#050810')
    expect(config.colors.accent).toBe('#00D4FF')
  })

  it('returns abyss config for year 4', () => {
    const config = getZoneConfig(4)
    expect(config.zone).toBe('abyss')
    expect(config.colors.bg).toBe('#02020A')
    expect(config.colors.accent).toBe('#FFD700')
  })
})

describe('yearToZone', () => {
  it('maps years to correct zone strings', () => {
    expect(yearToZone(1)).toBe('surface')
    expect(yearToZone(2)).toBe('twilight')
    expect(yearToZone(3)).toBe('midnight')
    expect(yearToZone(4)).toBe('abyss')
  })
})

describe('ZONES', () => {
  it('has entries for all four years', () => {
    expect(Object.keys(ZONES)).toHaveLength(4)
  })

  it('each zone has all required color keys', () => {
    const requiredKeys = ['bg', 'accent', 'text', 'glow', 'particle']
    Object.values(ZONES).forEach((zone) => {
      requiredKeys.forEach((key) => {
        expect(zone.colors).toHaveProperty(key)
      })
    })
  })
})

describe('interpolateZoneColors', () => {
  it('returns surface colors at progress 0', () => {
    const result = interpolateZoneColors(0)
    expect(result.bg).toBe('#E8F4FD')
  })

  it('returns abyss colors at progress 1', () => {
    const result = interpolateZoneColors(1)
    expect(result.bg).toBe('#02020A')
  })

  it('returns an intermediate color at progress 0.5', () => {
    const result = interpolateZoneColors(0.5)
    expect(result.bg).not.toBe('#E8F4FD')
    expect(result.bg).not.toBe('#02020A')
    expect(result.bg).toMatch(/^#[0-9a-fA-F]{6}$/)
  })
})
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
npx jest __tests__/lib/zones.test.ts
```
Expected: FAIL — `Cannot find module '@/lib/zones'`

- [ ] **Step 3: Write `lib/zones.ts`**

Create `lib/zones.ts`:
```typescript
export type Zone = 'surface' | 'twilight' | 'midnight' | 'abyss'
export type AcademicYear = 1 | 2 | 3 | 4

export interface ZoneColors {
  bg: string
  accent: string
  text: string
  glow: string
  particle: string
}

export interface ZoneConfig {
  zone: Zone
  label: string
  year: AcademicYear
  colors: ZoneColors
  description: string
  emotionalNote: string
}

export const ZONES: Record<AcademicYear, ZoneConfig> = {
  1: {
    zone: 'surface',
    label: 'Ocean Surface',
    year: 1,
    colors: {
      bg: '#E8F4FD',
      accent: '#FFD700',
      text: '#0D3B5E',
      glow: '#F0E68C',
      particle: '#87CEEB',
    },
    description: 'You just arrived. Everything is bright and new.',
    emotionalNote: 'Warm, sun-drenched, overwhelming in the best way.',
  },
  2: {
    zone: 'twilight',
    label: 'Twilight Zone',
    year: 2,
    colors: {
      bg: '#0D3B5E',
      accent: '#4ECDC4',
      text: '#E8F4FD',
      glow: '#20B2AA',
      particle: '#1A6B8A',
    },
    description: "Sunlight fading. You're finding your domain.",
    emotionalNote: 'Deeper blues, bioluminescence beginning.',
  },
  3: {
    zone: 'midnight',
    label: 'Midnight Zone',
    year: 3,
    colors: {
      bg: '#050810',
      accent: '#00D4FF',
      text: '#E8F4FD',
      glow: '#7C3AED',
      particle: '#00D4FF',
    },
    description: 'No sunlight reaches here. You navigate by your own light.',
    emotionalNote: 'Electric cyan, violet glows. High stakes.',
  },
  4: {
    zone: 'abyss',
    label: 'The Abyss',
    year: 4,
    colors: {
      bg: '#02020A',
      accent: '#FFD700',
      text: '#FFFFFF',
      glow: '#FFD700',
      particle: '#C0C0C0',
    },
    description: 'The rarest creatures on earth live here.',
    emotionalNote: 'Earned. Rare. The exit year.',
  },
}

export function getZoneConfig(year: AcademicYear): ZoneConfig {
  return ZONES[year]
}

export function yearToZone(year: AcademicYear): Zone {
  return ZONES[year].zone
}

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return [r, g, b]
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpColor(colorA: string, colorB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(colorA)
  const [r2, g2, b2] = hexToRgb(colorB)
  return rgbToHex(lerp(r1, r2, t), lerp(g1, g2, t), lerp(b1, b2, t))
}

// progress: 0 = surface, 1 = abyss
export function interpolateZoneColors(progress: number): ZoneColors {
  const clampedProgress = Math.max(0, Math.min(1, progress))
  const yearFloat = 1 + clampedProgress * 3 // 1 to 4
  const yearA = Math.max(1, Math.floor(yearFloat)) as AcademicYear
  const yearB = Math.min(4, Math.ceil(yearFloat)) as AcademicYear
  const t = yearFloat - Math.floor(yearFloat)

  if (yearA === yearB) return ZONES[yearA].colors

  const a = ZONES[yearA].colors
  const b = ZONES[yearB].colors

  return {
    bg: lerpColor(a.bg, b.bg, t),
    accent: lerpColor(a.accent, b.accent, t),
    text: lerpColor(a.text, b.text, t),
    glow: lerpColor(a.glow, b.glow, t),
    particle: lerpColor(a.particle, b.particle, t),
  }
}

export const ZONE_ORDER: AcademicYear[] = [1, 2, 3, 4]

export const MODULE_NAMES: string[] = [
  'Dashboard',
  'Year Roadmap',
  'Curriculum Reality Check',
  'Skill Depth',
  'Expedition Board',
  'Mentor Sonar',
  'Profile',
  'Settings',
]
```

- [ ] **Step 4: Run tests — verify they pass**

```bash
npx jest __tests__/lib/zones.test.ts
```
Expected: `Tests: 9 passed`

- [ ] **Step 5: Commit**

```bash
git add lib/zones.ts __tests__/lib/zones.test.ts
git commit -m "feat: add zone system with palette constants and color interpolation"
```

---

## Task 6: Types

**Files:**
- Create: `types/index.ts`

- [ ] **Step 1: Write types**

Create `types/index.ts`:
```typescript
import type { AcademicYear, Zone } from '@/lib/zones'

export type { AcademicYear, Zone }

export type SkillDepth = 'surface' | 'sunlight' | 'twilight' | 'midnight' | 'abyss'

export interface TantroxUser {
  id: string
  email: string
  microsoft_id: string
  display_name: string
  academic_year: AcademicYear | null
  archetype: string | null
  skill_depth: SkillDepth | null
  onboarding_complete: boolean
  created_at: string
}

export interface ZoneContextValue {
  year: AcademicYear
  setYear: (year: AcademicYear) => void
}

export interface ModuleCard {
  name: string
  description: string
  href: string
  tentacleIndex: number
}

export const MODULES: ModuleCard[] = [
  { name: 'Dashboard', description: 'Your mission control. Year zone, skill depth, this month\'s actions.', href: '/dashboard', tentacleIndex: 0 },
  { name: 'Year Roadmap', description: 'Month-by-month field guide for your exact year. Opinionated. Specific.', href: '/roadmap', tentacleIndex: 1 },
  { name: 'Curriculum Reality Check', description: 'Upload your syllabus. Get the truth about what\'s worth your time.', href: '/curriculum', tentacleIndex: 2 },
  { name: 'Skill Depth', description: 'Honest diagnostic of where you actually are vs. where you think you are.', href: '/skill-depth', tentacleIndex: 3 },
  { name: 'Expedition Board', description: 'Hackathons as expeditions. Find your crew. Ship something real.', href: '/expedition', tentacleIndex: 4 },
  { name: 'Mentor Sonar', description: 'Seniors by batch and domain. Structured questions. No noise.', href: '/mentor-sonar', tentacleIndex: 5 },
  { name: 'Profile', description: 'Your archetype, your depth history, your skill card.', href: '/profile', tentacleIndex: 6 },
  { name: 'Settings', description: 'Update your year, retake quizzes, manage your account.', href: '/settings', tentacleIndex: 7 },
]
```

- [ ] **Step 2: Commit**

```bash
git add types/index.ts
git commit -m "feat: add core TypeScript types and module definitions"
```

---

## Task 7: Global Styles, Fonts, Root Layout

**Files:**
- Create: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Zone CSS custom properties — defaults to Year 1 (surface) */
:root {
  --zone-bg: #E8F4FD;
  --zone-accent: #FFD700;
  --zone-text: #0D3B5E;
  --zone-glow: #F0E68C;
  --zone-particle: #87CEEB;
}

/* Smooth zone transitions */
body {
  background-color: var(--zone-bg);
  color: var(--zone-text);
  transition: background-color 0.6s ease, color 0.3s ease;
  font-family: var(--font-space-grotesk), sans-serif;
  overflow-x: hidden;
}

/* Scrollbar — dark, minimal */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: #02020A;
}
::-webkit-scrollbar-thumb {
  background: var(--zone-accent);
  border-radius: 2px;
}

/* Bioluminescent text glow utility */
.glow-text {
  text-shadow:
    0 0 10px var(--zone-glow),
    0 0 30px var(--zone-glow),
    0 0 60px var(--zone-glow);
}

.glow-border {
  box-shadow:
    0 0 8px var(--zone-accent),
    inset 0 0 8px rgba(0, 0, 0, 0.3);
}

/* Frosted glass utility */
.glass {
  background: rgba(5, 8, 16, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

/* Light ray beam — used in hero background */
.light-ray {
  position: absolute;
  width: 2px;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.6),
    rgba(255, 255, 255, 0)
  );
  transform-origin: top center;
  animation: ray 8s ease-in-out infinite;
}

/* Selection color */
::selection {
  background: var(--zone-accent);
  color: #02020A;
}

/* Remove blue outline on R3F canvas */
canvas:focus {
  outline: none;
}
```

- [ ] **Step 2: Write `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import { Syne, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { SessionProvider } from '@/components/providers/SessionProvider'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tantrox — Your College Operating System',
  description: 'Four years. One system. No wasted time. The college OS for engineering students at Amrita Vishwa Vidyapeetham Chennai.',
  keywords: ['college', 'engineering', 'student', 'amrita', 'roadmap', 'career'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: global styles with zone CSS vars and root layout with fonts"
```

---

## Task 8: Supabase Client

**Files:**
- Create: `lib/supabase.ts`
- Create: `lib/supabase-server.ts`

- [ ] **Step 1: Write browser client**

Create `lib/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

- [ ] **Step 2: Write server client**

Create `lib/supabase-server.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'

export function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Missing Supabase server environment variables.')
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  })
}
```

- [ ] **Step 3: Commit**

```bash
git add lib/supabase.ts lib/supabase-server.ts
git commit -m "feat: Supabase browser and server clients"
```

---

## Task 9: NextAuth v5 + Microsoft Azure AD

**Files:**
- Create: `lib/auth.ts`
- Create: `app/api/auth/[...nextauth]/route.ts`

- [ ] **Step 1: Write `lib/auth.ts`**

```typescript
import NextAuth from 'next-auth'
import MicrosoftEntraID from 'next-auth/providers/microsoft-entra-id'
import { createServerClient } from './supabase-server'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AZURE_AD_TENANT_ID!,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      const domain = process.env.COLLEGE_EMAIL_DOMAIN ?? 'ch.students.amrita.edu'
      if (!user.email?.endsWith(`@${domain}`)) {
        return false
      }
      return true
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
  },
  events: {
    async signIn({ user, isNewUser }) {
      if (!isNewUser || !user.email || !user.id) return
      const supabase = createServerClient()
      await supabase.from('users').upsert({
        id: user.id,
        email: user.email,
        microsoft_id: user.id,
        display_name: user.name ?? user.email.split('@')[0],
        onboarding_complete: false,
        created_at: new Date().toISOString(),
      }, { onConflict: 'id' })
    },
  },
  pages: {
    signIn: '/',
    newUser: '/onboarding',
    error: '/',
  },
})
```

- [ ] **Step 2: Write route handler**

Create `app/api/auth/[...nextauth]/route.ts`:
```typescript
import { handlers } from '@/lib/auth'

export const { GET, POST } = handlers
```

- [ ] **Step 3: Commit**

```bash
git add lib/auth.ts app/api/auth/
git commit -m "feat: NextAuth v5 with Microsoft Azure AD and college email domain guard"
```

---

## Task 10: SessionProvider and ZoneProvider

**Files:**
- Create: `components/providers/SessionProvider.tsx`
- Create: `components/providers/ZoneProvider.tsx`

- [ ] **Step 1: Write SessionProvider**

```tsx
// components/providers/SessionProvider.tsx
'use client'
import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
}
```

- [ ] **Step 2: Write ZoneProvider**

```tsx
// components/providers/ZoneProvider.tsx
'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { getZoneConfig } from '@/lib/zones'
import type { AcademicYear } from '@/types'

interface ZoneContextValue {
  year: AcademicYear
  setYear: (year: AcademicYear) => void
}

const ZoneContext = createContext<ZoneContextValue>({
  year: 1,
  setYear: () => {},
})

export function ZoneProvider({
  children,
  initialYear = 1,
}: {
  children: React.ReactNode
  initialYear?: AcademicYear
}) {
  const [year, setYear] = useState<AcademicYear>(initialYear)

  useEffect(() => {
    const config = getZoneConfig(year)
    const root = document.documentElement
    root.style.setProperty('--zone-bg', config.colors.bg)
    root.style.setProperty('--zone-accent', config.colors.accent)
    root.style.setProperty('--zone-text', config.colors.text)
    root.style.setProperty('--zone-glow', config.colors.glow)
    root.style.setProperty('--zone-particle', config.colors.particle)
  }, [year])

  return (
    <ZoneContext.Provider value={{ year, setYear }}>
      {children}
    </ZoneContext.Provider>
  )
}

export function useZone() {
  return useContext(ZoneContext)
}
```

- [ ] **Step 3: Commit**

```bash
git add components/providers/
git commit -m "feat: SessionProvider and ZoneProvider with CSS var injection"
```

---

## Task 11: GlowButton Component

**Files:**
- Create: `components/ui/GlowButton.tsx`
- Create: `__tests__/components/ui/GlowButton.test.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/components/ui/GlowButton.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { GlowButton } from '@/components/ui/GlowButton'

describe('GlowButton', () => {
  it('renders children text', () => {
    render(<GlowButton>Start Your Dive</GlowButton>)
    expect(screen.getByText('Start Your Dive')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<GlowButton onClick={handleClick}>Click me</GlowButton>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders as an anchor when href is provided', () => {
    render(<GlowButton href="/test">Link Button</GlowButton>)
    const el = screen.getByRole('link')
    expect(el).toHaveAttribute('href', '/test')
  })

  it('applies gold variant classes', () => {
    render(<GlowButton variant="gold">Gold</GlowButton>)
    const btn = screen.getByText('Gold')
    expect(btn.className).toContain('bg-')
  })

  it('is disabled when loading prop is true', () => {
    render(<GlowButton loading>Loading</GlowButton>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
  })
})
```

- [ ] **Step 2: Run test — verify fail**

```bash
npx jest __tests__/components/ui/GlowButton.test.tsx
```
Expected: FAIL — `Cannot find module '@/components/ui/GlowButton'`

- [ ] **Step 3: Write GlowButton**

Create `components/ui/GlowButton.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface GlowButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'ghost' | 'gold'
  loading?: boolean
  className?: string
  type?: 'button' | 'submit'
}

export function GlowButton({
  children,
  onClick,
  href,
  variant = 'ghost',
  loading = false,
  className = '',
  type = 'button',
}: GlowButtonProps) {
  const base =
    'relative inline-flex items-center justify-center px-8 py-3 rounded-full font-syne font-bold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer select-none overflow-hidden'

  const variants = {
    ghost:
      'border border-[var(--zone-accent)] text-[var(--zone-accent)] bg-transparent hover:bg-[var(--zone-accent)] hover:text-[#02020A]',
    gold:
      'bg-[#FFD700] text-[#02020A] border border-[#FFD700] hover:bg-transparent hover:text-[#FFD700]',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        style={{ display: 'inline-block' }}
      >
        <Link href={href} className={classes}>
          {children}
          <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-20 bg-[var(--zone-glow)] transition-opacity duration-300" />
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={classes}
      whileHover={{ scale: loading ? 1 : 1.04 }}
      whileTap={{ scale: loading ? 1 : 0.97 }}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
          Loading...
        </span>
      ) : (
        children
      )}
      <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-20 bg-[var(--zone-glow)] transition-opacity duration-300" />
    </motion.button>
  )
}
```

- [ ] **Step 4: Run tests — verify pass**

```bash
npx jest __tests__/components/ui/GlowButton.test.tsx
```
Expected: `Tests: 5 passed`

- [ ] **Step 5: Commit**

```bash
git add components/ui/GlowButton.tsx __tests__/components/ui/GlowButton.test.tsx
git commit -m "feat: GlowButton component with ghost and gold variants"
```

---

## Task 12: ZoneBadge Component

**Files:**
- Create: `components/ui/ZoneBadge.tsx`

- [ ] **Step 1: Write ZoneBadge**

```tsx
// components/ui/ZoneBadge.tsx
'use client'
import { motion } from 'framer-motion'
import { getZoneConfig } from '@/lib/zones'
import type { AcademicYear } from '@/types'

interface ZoneBadgeProps {
  year: AcademicYear
  size?: 'sm' | 'md'
}

export function ZoneBadge({ year, size = 'md' }: ZoneBadgeProps) {
  const config = getZoneConfig(year)

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  return (
    <motion.span
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-flex items-center gap-1.5 rounded-full font-mono border ${sizes[size]}`}
      style={{
        borderColor: config.colors.accent,
        color: config.colors.accent,
        boxShadow: `0 0 8px ${config.colors.glow}44`,
        background: `${config.colors.bg}22`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: config.colors.accent, boxShadow: `0 0 4px ${config.colors.accent}` }}
      />
      Year {year} · {config.label}
    </motion.span>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/ZoneBadge.tsx
git commit -m "feat: ZoneBadge with bioluminescent glow pulse"
```

---

## Task 13: ParticleField Component

**Files:**
- Create: `components/ui/ParticleField.tsx`

- [ ] **Step 1: Write ParticleField**

```tsx
// components/ui/ParticleField.tsx
'use client'
import { useRef, useEffect } from 'react'

interface ParticleFieldProps {
  color?: string
  count?: number
  className?: string
}

export function ParticleField({
  color = '#87CEEB',
  count = 70,
  className = '',
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 0.5,
      vy: -(Math.random() * 0.4 + 0.1),
      vx: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.5 + 0.2,
      opacityDelta: (Math.random() - 0.5) * 0.005,
    }))

    let animId: number

    function draw() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.opacity += p.opacityDelta
        if (p.opacity <= 0.1 || p.opacity >= 0.8) p.opacityDelta *= -1
        if (p.y < -5) {
          p.y = canvas.height + 5
          p.x = Math.random() * canvas.width
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = color + Math.round(p.opacity * 255).toString(16).padStart(2, '0')
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [color, count])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/ParticleField.tsx
git commit -m "feat: canvas-based ParticleField with drift animation"
```

---

## Task 14: Octopus Materials and Tentacle Segment

**Files:**
- Create: `components/octopus/OctopusMaterials.tsx`
- Create: `components/octopus/TentacleSegment.tsx`

- [ ] **Step 1: Write OctopusMaterials**

```tsx
// components/octopus/OctopusMaterials.tsx
'use client'
import { useMemo } from 'react'
import * as THREE from 'three'

export function useOctopusMaterials() {
  return useMemo(
    () => ({
      head: new THREE.MeshStandardMaterial({
        color: '#D8D8D8',
        metalness: 0.85,
        roughness: 0.15,
        envMapIntensity: 1.2,
      }),
      visor: new THREE.MeshStandardMaterial({
        color: '#0a1628',
        metalness: 0.3,
        roughness: 0.05,
        transparent: true,
        opacity: 0.7,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: '#00AAFF',
        emissive: '#0055FF',
        emissiveIntensity: 3,
        transparent: true,
        opacity: 0.92,
      }),
      tentacle: new THREE.MeshStandardMaterial({
        color: '#C05500',
        emissive: '#FF7700',
        emissiveIntensity: 0.35,
        roughness: 0.75,
        metalness: 0.05,
      }),
      suctionCup: new THREE.MeshStandardMaterial({
        color: '#FF9944',
        emissive: '#FF6600',
        emissiveIntensity: 0.4,
        roughness: 0.6,
      }),
    }),
    []
  )
}
```

- [ ] **Step 2: Write TentacleSegment**

```tsx
// components/octopus/TentacleSegment.tsx
'use client'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface TentacleSegmentProps {
  index: number
  spread?: number
}

export function TentacleSegment({ index, spread = 1 }: TentacleSegmentProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const angle = (index / 8) * Math.PI * 2

  const curve = useMemo(() => {
    const points = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      const r = (0.28 + t * 0.75) * spread
      const x = Math.cos(angle) * r
      const y = -0.45 - t * 1.3 + Math.sin(t * Math.PI) * 0.15
      const z = Math.sin(angle) * r
      points.push(new THREE.Vector3(x, y, z))
    }
    return new THREE.CatmullRomCurve3(points)
  }, [angle, spread])

  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 24, 0.038 - 0.025 * 0, 8, false),
    [curve]
  )

  const suctionPositions = useMemo(() => {
    return curve.getPoints(8).slice(2)
  }, [curve])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.elapsedTime
    const mat = meshRef.current.material as THREE.MeshStandardMaterial
    mat.emissiveIntensity = 0.25 + Math.sin(t * 1.6 + index * 0.9) * 0.25
  })

  return (
    <group>
      <mesh ref={meshRef} geometry={tubeGeom}>
        <meshStandardMaterial
          color="#C05500"
          emissive="#FF7700"
          emissiveIntensity={0.3}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>
      {suctionPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.022, 6, 6]} />
          <meshStandardMaterial
            color="#FF9944"
            emissive="#FF6600"
            emissiveIntensity={0.4}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/octopus/OctopusMaterials.tsx components/octopus/TentacleSegment.tsx
git commit -m "feat: octopus materials hook and animated tentacle segment"
```

---

## Task 15: OctopusBody and OctopusHero

**Files:**
- Create: `components/octopus/OctopusBody.tsx`
- Create: `components/octopus/OctopusHero.tsx`

- [ ] **Step 1: Write OctopusBody**

```tsx
// components/octopus/OctopusBody.tsx
'use client'
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'
import { TentacleSegment } from './TentacleSegment'

interface OctopusBodyProps {
  hovering?: boolean
}

export function OctopusBody({ hovering = false }: OctopusBodyProps) {
  const groupRef = useRef<THREE.Group>(null)

  const { spread } = useSpring({
    spread: hovering ? 1.18 : 1,
    config: { tension: 100, friction: 18 },
  })

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.06
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.08
  })

  return (
    <animated.group ref={groupRef}>
      {/* Main head dome */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.52, 48, 48]} />
        <meshStandardMaterial
          color="#D8D8D8"
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>

      {/* Visor / circuit panel */}
      <mesh position={[0, 0.05, 0.38]}>
        <circleGeometry args={[0.28, 32]} />
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.3}
          roughness={0.05}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.18, 0.18, 0.44]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial
          color="#00AAFF"
          emissive="#0055FF"
          emissiveIntensity={3}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[-0.18, 0.18, 0.58]} color="#0066FF" intensity={2} distance={1.8} />

      {/* Right eye */}
      <mesh position={[0.18, 0.18, 0.44]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial
          color="#00AAFF"
          emissive="#0055FF"
          emissiveIntensity={3}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[0.18, 0.18, 0.58]} color="#0066FF" intensity={2} distance={1.8} />

      {/* Ambient glow from body */}
      <pointLight position={[0, 0, 0]} color="#002266" intensity={0.8} distance={2.5} />

      {/* 8 Tentacles */}
      {Array.from({ length: 8 }, (_, i) => (
        <animated.group key={i} scale={spread}>
          <TentacleSegment index={i} spread={1} />
        </animated.group>
      ))}
    </animated.group>
  )
}
```

- [ ] **Step 2: Write OctopusHero**

```tsx
// components/octopus/OctopusHero.tsx
'use client'
import { Suspense, useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { OctopusBody } from './OctopusBody'

function Scene({ hovering }: { hovering: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 4, 2]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-2, -1, -2]} intensity={0.3} color="#001133" />
      <Environment preset="night" />
      <OctopusBody hovering={hovering} />
    </>
  )
}

export function OctopusHero() {
  const [hovering, setHovering] = useState(false)

  return (
    <div
      className="w-full h-full"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 2.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <Scene hovering={hovering} />
        </Suspense>
      </Canvas>
    </div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/octopus/OctopusBody.tsx components/octopus/OctopusHero.tsx
git commit -m "feat: OctopusBody mesh with animated tentacles and OctopusHero R3F canvas"
```

---

## Task 16: OctopusShell (Mini App-Shell Variant)

**Files:**
- Create: `components/octopus/OctopusShell.tsx`

- [ ] **Step 1: Write OctopusShell**

```tsx
// components/octopus/OctopusShell.tsx
'use client'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OctopusBody } from './OctopusBody'

function MiniScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 2, 1]} intensity={0.6} />
      <OctopusBody />
    </>
  )
}

export function OctopusShell() {
  return (
    <div className="fixed bottom-6 right-6 w-20 h-20 z-40 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 2.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <MiniScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/octopus/OctopusShell.tsx
git commit -m "feat: OctopusShell ambient mini-octopus for app shell"
```

---

## Task 17: ZoneBackground (Scroll-Driven CSS Vars)

**Files:**
- Create: `components/landing/ZoneBackground.tsx`

- [ ] **Step 1: Write ZoneBackground**

```tsx
// components/landing/ZoneBackground.tsx
'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { interpolateZoneColors } from '@/lib/zones'

gsap.registerPlugin(ScrollTrigger)

export function ZoneBackground() {
  const progressRef = useRef({ value: 0 })

  useEffect(() => {
    const tween = gsap.to(progressRef.current, {
      value: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          const colors = interpolateZoneColors(self.progress)
          const root = document.documentElement
          root.style.setProperty('--zone-bg', colors.bg)
          root.style.setProperty('--zone-accent', colors.accent)
          root.style.setProperty('--zone-text', colors.text)
          root.style.setProperty('--zone-glow', colors.glow)
          root.style.setProperty('--zone-particle', colors.particle)
        },
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return null
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/ZoneBackground.tsx
git commit -m "feat: GSAP ScrollTrigger ZoneBackground for scroll-driven palette transitions"
```

---

## Task 18: LandingNav

**Files:**
- Create: `components/landing/LandingNav.tsx`

- [ ] **Step 1: Write LandingNav**

```tsx
// components/landing/LandingNav.tsx
'use client'
import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'

export function LandingNav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > 60))
    return unsub
  }, [scrollY])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5,8,16,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,215,0,0.1)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <motion.span
          className="font-syne font-extrabold text-xl tracking-tight"
          style={{ color: scrolled ? '#FFD700' : 'white' }}
          animate={scrolled ? { textShadow: '0 0 20px #FFD70066' } : { textShadow: 'none' }}
          transition={{ duration: 0.4 }}
        >
          TANTROX
        </motion.span>

        {/* CTA */}
        <GlowButton
          variant={scrolled ? 'gold' : 'ghost'}
          onClick={() => signIn('microsoft-entra-id')}
        >
          Start Your Dive
        </GlowButton>
      </div>
    </motion.header>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/LandingNav.tsx
git commit -m "feat: LandingNav with scroll-responsive transparent-to-frosted-glass transition"
```

---

## Task 19: HeroSection

**Files:**
- Create: `components/landing/HeroSection.tsx`

- [ ] **Step 1: Write HeroSection**

```tsx
// components/landing/HeroSection.tsx
'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'
import { ParticleField } from '@/components/ui/ParticleField'

const OctopusHero = dynamic(
  () => import('@/components/octopus/OctopusHero').then((m) => m.OctopusHero),
  { ssr: false, loading: () => <div className="w-full h-full" /> }
)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function HeroSection() {
  const [showChevron, setShowChevron] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowChevron(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background: animated light rays */}
      <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(180deg, #E8F4FD 0%, #87CEEB 60%, #4A90C4 100%)' }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className="light-ray"
            style={{
              left: `${10 + i * 13}%`,
              top: 0,
              height: `${55 + Math.random() * 30}%`,
              animationDelay: `${i * 1.1}s`,
              animationDuration: `${6 + i * 1.3}s`,
              transform: `rotate(${-8 + i * 3}deg)`,
            }}
          />
        ))}
      </div>

      {/* Particles */}
      <ParticleField color="#87CEEB" count={60} className="z-0" />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Wordmark above octopus */}
        <motion.h1
          className="font-syne font-extrabold text-5xl md:text-7xl mb-2 tracking-tight"
          style={{ color: '#0D3B5E', textShadow: '0 0 40px rgba(255,215,0,0.3)' }}
          variants={itemVariants}
        >
          TANTROX
        </motion.h1>

        {/* Octopus */}
        <motion.div
          className="w-64 h-64 md:w-80 md:h-80 my-4"
          variants={itemVariants}
        >
          <OctopusHero />
        </motion.div>

        {/* Headline */}
        <motion.p
          className="font-syne font-extrabold text-3xl md:text-5xl text-[#0D3B5E] mb-4 leading-tight"
          variants={itemVariants}
        >
          Four years. One system.
          <br />
          <span style={{ color: '#FFD700' }}>No wasted time.</span>
        </motion.p>

        {/* Subline */}
        <motion.p
          className="font-grotesk text-lg md:text-xl text-[#1A5276] max-w-xl mb-8 leading-relaxed"
          variants={itemVariants}
        >
          The college operating system that knows your year, your level,
          and exactly what to do next.
        </motion.p>

        {/* CTA */}
        <motion.div variants={itemVariants}>
          <GlowButton
            variant="ghost"
            onClick={() => signIn('microsoft-entra-id')}
          >
            Start Your Dive
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Scroll chevron */}
      {showChevron && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="animate-chevron-bounce text-[#0D3B5E] opacity-60">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>
      )}
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/HeroSection.tsx
git commit -m "feat: HeroSection with 3D octopus, light rays, particle field, and staggered entrance"
```

---

## Task 20: ProblemSection

**Files:**
- Create: `components/landing/ProblemSection.tsx`

- [ ] **Step 1: Write ProblemSection**

```tsx
// components/landing/ProblemSection.tsx
'use client'
import { motion } from 'framer-motion'

const collegeGives = [
  'Data Structures (2019 textbook)',
  'Operating Systems theory',
  'Software Engineering SDLC diagrams',
  'DBMS normalization forms',
  'Compiler design automata',
  'Computer Networks OSI model',
]

const worldExpects = [
  'Ship production code',
  'Git, CI/CD, Docker',
  'Build things from scratch',
  'Debug under pressure',
  'Communicate technically',
  'Learn what wasn\'t taught',
]

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

const rightItemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export function ProblemSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      <div className="max-w-5xl w-full mx-auto">
        <motion.h2
          className="font-syne font-extrabold text-4xl md:text-6xl text-center mb-4"
          style={{ color: 'var(--zone-text)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          You're expected to do
          <br />
          <span style={{ color: 'var(--zone-accent)' }}>two jobs at once.</span>
        </motion.h2>

        <motion.p
          className="font-grotesk text-center text-lg mb-16 max-w-xl mx-auto opacity-70"
          style={{ color: 'var(--zone-text)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Study the curriculum to pass exams. Build real skills to get hired.
          Nobody teaches you how to do both. Nobody even acknowledges the conflict.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {/* Divider line — draws on scroll */}
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'var(--zone-accent)', opacity: 0.3 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />

          {/* Left: College gives */}
          <div>
            <motion.h3
              className="font-syne font-bold text-xl mb-6 opacity-60"
              style={{ color: 'var(--zone-text)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              viewport={{ once: true }}
            >
              What college gives you
            </motion.h3>
            <motion.ul
              className="space-y-3"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {collegeGives.map((item) => (
                <motion.li
                  key={item}
                  variants={itemVariants}
                  className="font-mono text-sm flex items-center gap-3"
                  style={{ color: 'var(--zone-text)', opacity: 0.75 }}
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--zone-accent)' }} />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right: World expects */}
          <div>
            <motion.h3
              className="font-syne font-bold text-xl mb-6"
              style={{ color: 'var(--zone-accent)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              What the world expects
            </motion.h3>
            <motion.ul
              className="space-y-3"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {worldExpects.map((item) => (
                <motion.li
                  key={item}
                  variants={rightItemVariants}
                  className="font-mono text-sm flex items-center gap-3"
                  style={{ color: 'var(--zone-accent)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--zone-accent)', boxShadow: '0 0 6px var(--zone-glow)' }} />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        <motion.p
          className="font-grotesk text-center text-xl font-medium mt-16 max-w-2xl mx-auto"
          style={{ color: 'var(--zone-accent)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Tantrox is the bridge. The system that runs both jobs simultaneously — and tells you exactly what to do each month.
        </motion.p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/ProblemSection.tsx
git commit -m "feat: ProblemSection two-column scroll-reveal layout"
```

---

## Task 21: ModulesSection

**Files:**
- Create: `components/landing/ModulesSection.tsx`

- [ ] **Step 1: Write ModulesSection**

```tsx
// components/landing/ModulesSection.tsx
'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import VanillaTilt from 'vanilla-tilt'
import { MODULES } from '@/types'

function ModuleCard({ mod, index }: { mod: typeof MODULES[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardRef.current) return
    VanillaTilt.init(cardRef.current, {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000,
    })
    return () => {
      if (cardRef.current && (cardRef.current as any).vanillaTilt) {
        (cardRef.current as any).vanillaTilt.destroy()
      }
    }
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-6 rounded-2xl border cursor-default"
      style={{
        background: 'rgba(5, 8, 16, 0.6)',
        borderColor: 'var(--zone-accent)22',
        boxShadow: '0 0 20px var(--zone-glow)11',
      }}
    >
      {/* Tentacle index dot */}
      <span
        className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs"
        style={{
          background: 'var(--zone-accent)22',
          color: 'var(--zone-accent)',
          border: '1px solid var(--zone-accent)44',
        }}
      >
        {index + 1}
      </span>

      <h3
        className="font-syne font-bold text-lg mb-2 pr-8"
        style={{ color: 'var(--zone-accent)' }}
      >
        {mod.name}
      </h3>
      <p className="font-grotesk text-sm leading-relaxed opacity-70" style={{ color: 'var(--zone-text)' }}>
        {mod.description}
      </p>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px rounded"
        style={{ background: `linear-gradient(90deg, transparent, var(--zone-accent)66, transparent)` }}
      />
    </motion.div>
  )
}

export function ModulesSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      {/* Octopus watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
        <span className="font-syne font-extrabold text-[30vw] leading-none" style={{ color: 'var(--zone-accent)' }}>
          ◉
        </span>
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <motion.h2
          className="font-syne font-extrabold text-4xl md:text-6xl text-center mb-4"
          style={{ color: 'var(--zone-text)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          One system.
          <br />
          <span style={{ color: 'var(--zone-accent)' }}>Eight modules.</span>
        </motion.h2>

        <motion.p
          className="font-grotesk text-center text-lg mb-16 opacity-60 max-w-lg mx-auto"
          style={{ color: 'var(--zone-text)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Everything you actually need. Nothing you don't.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map((mod, i) => (
            <ModuleCard key={mod.name} mod={mod} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/ModulesSection.tsx
git commit -m "feat: ModulesSection with 8 tilt-enabled bioluminescent module cards"
```

---

## Task 22: ZoneScrollSection (The Centerpiece)

**Files:**
- Create: `components/landing/ZoneScrollSection.tsx`

- [ ] **Step 1: Write ZoneScrollSection**

```tsx
// components/landing/ZoneScrollSection.tsx
'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ZONES } from '@/lib/zones'
import type { AcademicYear } from '@/types'

gsap.registerPlugin(ScrollTrigger)

const YEAR_DESCRIPTIONS: Record<AcademicYear, { demand: string; emotion: string }> = {
  1: {
    demand: 'Find your footing. Pick one domain. Build your first real thing.',
    emotion: 'Overwhelming, exciting, full of possibility.',
  },
  2: {
    demand: 'Ship your first project. Enter your first hackathon. Commit to a direction.',
    emotion: 'The action year. Things become real.',
  },
  3: {
    demand: 'Internship. Research. Placement prep. The stakes are real now.',
    emotion: 'Navigate by your own light. This is the defining year.',
  },
  4: {
    demand: 'Choose your exit: job track or startup track. Ship something that lasts.',
    emotion: 'Rare. Earned. The world is waiting.',
  },
}

function ZoneCard({ year }: { year: AcademicYear }) {
  const config = ZONES[year]
  const desc = YEAR_DESCRIPTIONS[year]

  return (
    <motion.div
      className="relative w-full max-w-2xl mx-auto rounded-3xl p-8 md:p-12"
      style={{
        background: `${config.colors.bg}ee`,
        border: `1px solid ${config.colors.accent}44`,
        boxShadow: `0 0 60px ${config.colors.glow}33, 0 0 120px ${config.colors.glow}11`,
      }}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: '-20%' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Year label */}
      <div className="flex items-center gap-3 mb-6">
        <span
          className="font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-full border"
          style={{ color: config.colors.accent, borderColor: `${config.colors.accent}44` }}
        >
          Year {year}
        </span>
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: config.colors.accent, opacity: 0.6 }}
        >
          {config.label}
        </span>
      </div>

      {/* Palette swatches */}
      <div className="flex gap-2 mb-6">
        {Object.values(config.colors).slice(0, 4).map((color, i) => (
          <motion.span
            key={i}
            className="w-5 h-5 rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          />
        ))}
      </div>

      {/* Zone emotional note */}
      <p
        className="font-grotesk text-sm mb-3 opacity-60 italic"
        style={{ color: config.colors.text }}
      >
        {config.emotionalNote}
      </p>

      {/* What it demands */}
      <p
        className="font-syne font-bold text-xl md:text-2xl leading-snug mb-4"
        style={{ color: config.colors.text }}
      >
        {desc.demand}
      </p>

      <p
        className="font-grotesk text-sm opacity-70"
        style={{ color: config.colors.text }}
      >
        {desc.emotion}
      </p>

      {/* Year number watermark */}
      <span
        className="absolute bottom-6 right-8 font-syne font-extrabold text-8xl opacity-[0.06] select-none pointer-events-none leading-none"
        style={{ color: config.colors.accent }}
      >
        {year}
      </span>
    </motion.div>
  )
}

export function ZoneScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6"
      id="zone-scroll"
    >
      <motion.h2
        className="font-syne font-extrabold text-4xl md:text-6xl text-center mb-4"
        style={{ color: 'var(--zone-text)' }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Four years.
        <br />
        <span style={{ color: 'var(--zone-accent)' }}>Four depths.</span>
      </motion.h2>

      <motion.p
        className="font-grotesk text-center text-lg mb-24 opacity-60 max-w-lg mx-auto"
        style={{ color: 'var(--zone-text)' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        The deeper you go, the more you've grown. Each year has its own atmosphere, its own demands, its own UI.
      </motion.p>

      <div className="flex flex-col gap-32 max-w-3xl mx-auto">
        {([1, 2, 3, 4] as AcademicYear[]).map((year) => (
          <ZoneCard key={year} year={year} />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/ZoneScrollSection.tsx
git commit -m "feat: ZoneScrollSection with 4 ocean zone cards and palette swatches"
```

---

## Task 23: FinalCTASection

**Files:**
- Create: `components/landing/FinalCTASection.tsx`

- [ ] **Step 1: Write FinalCTASection**

```tsx
// components/landing/FinalCTASection.tsx
'use client'
import { motion } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'
import { ParticleField } from '@/components/ui/ParticleField'

export function FinalCTASection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ background: '#02020A' }}
    >
      <ParticleField color="#C0C0C0" count={40} className="z-0" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        <motion.p
          className="font-syne font-extrabold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight"
          style={{
            color: '#FFD700',
            textShadow: '0 0 20px #FFD70088, 0 0 60px #FFD70044',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          animate={{ textShadow: ['0 0 20px #FFD70066', '0 0 40px #FFD700aa', '0 0 20px #FFD70066'] }}
        >
          The rarest creatures
          <br />
          live at the bottom.
        </motion.p>

        <motion.p
          className="font-grotesk text-xl text-white/70 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Start your descent.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <GlowButton
            variant="gold"
            onClick={() => signIn('microsoft-entra-id')}
          >
            Start Your Dive
          </GlowButton>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        <p className="font-mono text-xs text-[#FFD700]/40 tracking-widest uppercase">
          Amrita Vishwa Vidyapeetham Chennai
        </p>
        <p className="font-mono text-xs text-[#FFD700]/25 tracking-widest">
          CYS Batch 2026–2030
        </p>
      </motion.footer>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/landing/FinalCTASection.tsx
git commit -m "feat: FinalCTASection abyss design with gold glow text"
```

---

## Task 24: Landing Page Layout and Route Group

**Files:**
- Create: `app/(landing)/layout.tsx`
- Create: `app/(landing)/page.tsx`

- [ ] **Step 1: Write landing layout**

```tsx
// app/(landing)/layout.tsx
import { LandingNav } from '@/components/landing/LandingNav'
import { ZoneBackground } from '@/components/landing/ZoneBackground'

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ZoneBackground />
      <LandingNav />
      {children}
    </>
  )
}
```

- [ ] **Step 2: Write landing page**

```tsx
// app/(landing)/page.tsx
import { HeroSection } from '@/components/landing/HeroSection'
import { ProblemSection } from '@/components/landing/ProblemSection'
import { ModulesSection } from '@/components/landing/ModulesSection'
import { ZoneScrollSection } from '@/components/landing/ZoneScrollSection'
import { FinalCTASection } from '@/components/landing/FinalCTASection'

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <ModulesSection />
      <ZoneScrollSection />
      <FinalCTASection />
    </main>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add app/'(landing)'/
git commit -m "feat: landing route group layout and page assembly"
```

---

## Task 25: App Shell Layout (Post-Login)

**Files:**
- Create: `app/(app)/layout.tsx`

- [ ] **Step 1: Write app shell layout**

```tsx
// app/(app)/layout.tsx
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { ZoneProvider } from '@/components/providers/ZoneProvider'
import dynamic from 'next/dynamic'

const OctopusShell = dynamic(
  () => import('@/components/octopus/OctopusShell').then((m) => m.OctopusShell),
  { ssr: false }
)

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect('/')

  return (
    <ZoneProvider initialYear={1}>
      <div className="min-h-screen transition-colors duration-700" style={{ background: 'var(--zone-bg)' }}>
        {/* Post-login nav placeholder — expanded in future spec */}
        <header
          className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid var(--zone-accent)22' }}
        >
          <span className="font-syne font-extrabold text-lg glow-text" style={{ color: 'var(--zone-accent)' }}>
            TANTROX
          </span>
        </header>
        <div className="pt-16">{children}</div>
        <OctopusShell />
      </div>
    </ZoneProvider>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add app/'(app)'/layout.tsx
git commit -m "feat: app shell layout with auth guard, ZoneProvider, and OctopusShell"
```

---

## Task 26: Placeholder Inner Pages

**Files:**
- Create: `app/(app)/dashboard/page.tsx`
- Create: `app/(app)/roadmap/page.tsx`
- Create: `app/(app)/curriculum/page.tsx`
- Create: `app/(app)/skill-depth/page.tsx`
- Create: `app/(app)/expedition/page.tsx`
- Create: `app/(app)/mentor-sonar/page.tsx`
- Create: `app/(app)/profile/page.tsx`
- Create: `app/onboarding/page.tsx`

- [ ] **Step 1: Write placeholder template (repeat for each page)**

Create all 7 inner pages using this template, replacing PAGE_NAME with the route name:

```tsx
// app/(app)/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="font-syne font-extrabold text-4xl glow-text" style={{ color: 'var(--zone-accent)' }}>
        Dashboard — Coming Soon
      </p>
    </main>
  )
}
```

Create the same for: `roadmap`, `curriculum`, `skill-depth`, `expedition`, `mentor-sonar`, `profile` — changing the name in the heading.

Create `app/onboarding/page.tsx`:
```tsx
export default function OnboardingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center" style={{ background: 'var(--zone-bg)' }}>
      <p className="font-syne font-extrabold text-4xl glow-text" style={{ color: 'var(--zone-accent)' }}>
        Onboarding — Coming Soon
      </p>
    </main>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add app/
git commit -m "feat: placeholder pages for all 7 inner routes and onboarding"
```

---

## Task 27: Environment Template and Final Verification

**Files:**
- Create: `.env.local` (not committed)
- Create: `.env.example`
- Modify: `.gitignore`

- [ ] **Step 1: Write .env.example**

```bash
# .env.example — copy to .env.local and fill in values
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

AZURE_AD_CLIENT_ID=
AZURE_AD_CLIENT_SECRET=
AZURE_AD_TENANT_ID=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

COLLEGE_EMAIL_DOMAIN=ch.students.amrita.edu
```

- [ ] **Step 2: Ensure .env.local is gitignored**

Verify `.gitignore` contains:
```
.env.local
.env*.local
```
If not present, add those lines to `.gitignore`.

- [ ] **Step 3: Create .env.local from template**

```bash
cp .env.example .env.local
```
Fill in `NEXTAUTH_SECRET` with a random value for local dev:
```bash
openssl rand -hex 32
```
Leave Azure AD and Supabase values empty for now — the app will still load (Supabase client throws on first use, not on import).

- [ ] **Step 4: Run full test suite**

```bash
npm test
```
Expected: `Tests: 14 passed` (zones + GlowButton tests). All green.

- [ ] **Step 5: Run dev build check**

```bash
npm run build
```
Expected: Build completes. Note any TypeScript errors and fix them. The landing page should build without errors. Pages that import Supabase will warn about missing env vars — that is expected in build without .env.local populated.

- [ ] **Step 6: Start dev server and visually verify**

```bash
npm run dev
```
Open `http://localhost:3000`. Verify:
- [ ] Page loads with Year 1 surface palette (light blue background)
- [ ] TANTROX wordmark visible in nav
- [ ] "Start Your Dive" button renders
- [ ] Scrolling shifts background color from light → dark
- [ ] ProblemSection two columns reveal on scroll
- [ ] ModulesSection 8 cards appear with tilt on hover
- [ ] ZoneScrollSection shows all 4 zone cards
- [ ] FinalCTASection shows pure black with gold text
- [ ] Octopus canvas renders (may show empty canvas if Three.js needs a moment)

- [ ] **Step 7: Commit**

```bash
git add .env.example .gitignore
git commit -m "chore: env template and final verification"
```

---

## Post-Plan Notes

### Azure AD Setup (Required Before Auth Works)
1. Go to [Azure Portal](https://portal.azure.com) → Azure Active Directory → App Registrations → New Registration
2. Name: `Tantrox`
3. Supported account types: **Accounts in this organizational directory only** (single tenant)
4. Redirect URI: `http://localhost:3000/api/auth/callback/microsoft-entra-id`
5. Copy Client ID → `AZURE_AD_CLIENT_ID`
6. Copy Tenant ID → `AZURE_AD_TENANT_ID`
7. Certificates & Secrets → New client secret → Copy value → `AZURE_AD_CLIENT_SECRET`

### Supabase Setup (Required Before Profile Creation Works)
Run this SQL in Supabase SQL Editor:
```sql
create table if not exists users (
  id text primary key,
  email text unique not null,
  microsoft_id text unique not null,
  display_name text not null,
  academic_year smallint,
  archetype text,
  skill_depth text,
  onboarding_complete boolean default false,
  created_at timestamptz default now()
);
```

### Known Limitations at This Stage
- The Three.js Canvas may flash on first load. This is expected with `dynamic` + `ssr: false`. Add a skeleton placeholder in the `loading` prop if needed.
- Azure AD and Supabase env vars must be filled in `.env.local` before auth and profile creation work. The landing page renders fully without them.
