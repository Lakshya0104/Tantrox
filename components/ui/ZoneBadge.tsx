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
