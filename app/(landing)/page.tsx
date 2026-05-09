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
