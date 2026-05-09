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
