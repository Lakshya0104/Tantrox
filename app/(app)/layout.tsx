import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { ZoneProvider } from '@/components/providers/ZoneProvider'
import { createServerClient } from '@/lib/supabase-server'
import type { AcademicYear } from '@/types'
import dynamic from 'next/dynamic'

const OctopusShell = dynamic(
  () => import('@/components/octopus/OctopusShell').then((m) => m.OctopusShell),
  { ssr: false }
)

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  if (!session) redirect('/')

  const supabase = createServerClient()
  const { data } = await supabase
    .from('users')
    .select('academic_year')
    .eq('id', session.user!.id)
    .single()
  const year = ((data?.academic_year as AcademicYear | null) ?? 1) as AcademicYear

  return (
    <ZoneProvider initialYear={year}>
      <div className="min-h-screen transition-colors duration-700" style={{ background: 'var(--zone-bg)' }}>
        <header
          className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid color-mix(in srgb, var(--zone-accent) 13%, transparent)' }}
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
