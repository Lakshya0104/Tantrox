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

export function interpolateZoneColors(progress: number): ZoneColors {
  const clampedProgress = Math.max(0, Math.min(1, progress))
  const yearFloat = 1 + clampedProgress * 3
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
