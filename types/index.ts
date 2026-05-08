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
  { name: 'Dashboard', description: "Your mission control. Year zone, skill depth, this month's actions.", href: '/dashboard', tentacleIndex: 0 },
  { name: 'Year Roadmap', description: "Month-by-month field guide for your exact year. Opinionated. Specific.", href: '/roadmap', tentacleIndex: 1 },
  { name: 'Curriculum Reality Check', description: "Upload your syllabus. Get the truth about what's worth your time.", href: '/curriculum', tentacleIndex: 2 },
  { name: 'Skill Depth', description: "Honest diagnostic of where you actually are vs. where you think you are.", href: '/skill-depth', tentacleIndex: 3 },
  { name: 'Expedition Board', description: "Hackathons as expeditions. Find your crew. Ship something real.", href: '/expedition', tentacleIndex: 4 },
  { name: 'Mentor Sonar', description: "Seniors by batch and domain. Structured questions. No noise.", href: '/mentor-sonar', tentacleIndex: 5 },
  { name: 'Profile', description: "Your archetype, your depth history, your skill card.", href: '/profile', tentacleIndex: 6 },
  { name: 'Settings', description: "Update your year, retake quizzes, manage your account.", href: '/settings', tentacleIndex: 7 },
]
