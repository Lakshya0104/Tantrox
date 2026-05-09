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
