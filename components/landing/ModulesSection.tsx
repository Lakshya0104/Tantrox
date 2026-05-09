'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import VanillaTilt from 'vanilla-tilt'
import { MODULES } from '@/types'
import type { ModuleCard } from '@/types'

function ModuleCardItem({ mod, index }: { mod: ModuleCard; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    VanillaTilt.init(el, {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000,
    })
    return () => {
      const tiltEl = el as HTMLDivElement & { vanillaTilt?: { destroy: () => void } }
      if (tiltEl.vanillaTilt) {
        tiltEl.vanillaTilt.destroy()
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

      <h3 className="font-syne font-bold text-lg mb-2 pr-8" style={{ color: 'var(--zone-accent)' }}>
        {mod.name}
      </h3>
      <p className="font-grotesk text-sm leading-relaxed" style={{ color: 'var(--zone-text)', opacity: 0.7 }}>
        {mod.description}
      </p>

      <div
        className="absolute bottom-0 left-6 right-6 h-px rounded"
        style={{ background: 'linear-gradient(90deg, transparent, var(--zone-accent)66, transparent)' }}
      />
    </motion.div>
  )
}

export function ModulesSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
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
          className="font-grotesk text-center text-lg mb-16 max-w-lg mx-auto"
          style={{ color: 'var(--zone-text)', opacity: 0.6 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Everything you actually need. Nothing you don&apos;t.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map((mod, i) => (
            <ModuleCardItem key={mod.name} mod={mod} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
