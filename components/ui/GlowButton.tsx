'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface GlowButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'ghost' | 'gold'
  loading?: boolean
  className?: string
  type?: 'button' | 'submit'
}

export function GlowButton({
  children,
  onClick,
  href,
  variant = 'ghost',
  loading = false,
  className = '',
  type = 'button',
}: GlowButtonProps) {
  const base =
    'relative inline-flex items-center justify-center px-8 py-3 rounded-full font-syne font-bold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer select-none overflow-hidden'

  const variants = {
    ghost:
      'border border-[var(--zone-accent)] text-[var(--zone-accent)] bg-transparent hover:bg-[var(--zone-accent)] hover:text-[#02020A]',
    gold:
      'bg-[#FFD700] text-[#02020A] border border-[#FFD700] hover:bg-transparent hover:text-[#FFD700]',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        style={{ display: 'inline-block' }}
      >
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={classes}
      whileHover={{ scale: loading ? 1 : 1.04 }}
      whileTap={{ scale: loading ? 1 : 0.97 }}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
          Loading...
        </span>
      ) : (
        children
      )}
    </motion.button>
  )
}
