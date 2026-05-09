'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { interpolateZoneColors } from '@/lib/zones'

export function ZoneBackground() {
  if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        onUpdate: (self) => {
          const colors = interpolateZoneColors(self.progress)
          const root = document.documentElement
          root.style.setProperty('--zone-bg', colors.bg)
          root.style.setProperty('--zone-accent', colors.accent)
          root.style.setProperty('--zone-text', colors.text)
          root.style.setProperty('--zone-glow', colors.glow)
          root.style.setProperty('--zone-particle', colors.particle)
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return null
}
