'use client'
import { motion } from 'framer-motion'
import { ZONES } from '@/lib/zones'
import type { AcademicYear } from '@/types'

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
      <div className="flex items-center gap-3 mb-6">
        <span
          className="font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-full border"
          style={{ color: config.colors.accent, borderColor: `${config.colors.accent}44` }}
        >
          Year {year}
        </span>
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: config.colors.accent, opacity: 0.6 }}>
          {config.label}
        </span>
      </div>

      <div className="flex gap-2 mb-6">
        {Object.values(config.colors).slice(0, 4).map((color, i) => (
          <motion.span
            key={i}
            className="w-5 h-5 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          />
        ))}
      </div>

      <p className="font-grotesk text-sm mb-3 italic" style={{ color: config.colors.text, opacity: 0.6 }}>
        {config.emotionalNote}
      </p>

      <p className="font-syne font-bold text-xl md:text-2xl leading-snug mb-4" style={{ color: config.colors.text }}>
        {desc.demand}
      </p>

      <p className="font-grotesk text-sm" style={{ color: config.colors.text, opacity: 0.7 }}>
        {desc.emotion}
      </p>

      <span
        className="absolute bottom-6 right-8 font-syne font-extrabold text-8xl select-none pointer-events-none leading-none"
        style={{ color: config.colors.accent, opacity: 0.06 }}
      >
        {year}
      </span>
    </motion.div>
  )
}

export function ZoneScrollSection() {
  return (
    <section className="relative py-24 px-6" id="zone-scroll">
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
        className="font-grotesk text-center text-lg mb-24 max-w-lg mx-auto"
        style={{ color: 'var(--zone-text)', opacity: 0.6 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        The deeper you go, the more you&apos;ve grown. Each year has its own atmosphere, its own demands, its own UI.
      </motion.p>

      <div className="flex flex-col gap-32 max-w-3xl mx-auto">
        {([1, 2, 3, 4] as AcademicYear[]).map((year) => (
          <ZoneCard key={year} year={year} />
        ))}
      </div>
    </section>
  )
}
