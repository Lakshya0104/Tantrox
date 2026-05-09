'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      animate={{
        background: scrolled ? 'rgba(5,8,16,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
        borderBottom: scrolled ? '1px solid rgba(255,215,0,0.1)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.span
          className="font-syne font-extrabold text-xl tracking-tight"
          animate={{
            color: scrolled ? '#FFD700' : '#ffffff',
            textShadow: scrolled ? '0 0 20px #FFD70066' : 'none',
          }}
          transition={{ duration: 0.4 }}
        >
          TANTROX
        </motion.span>

        <GlowButton
          variant={scrolled ? 'gold' : 'ghost'}
          onClick={() => signIn('microsoft-entra-id')}
        >
          Start Your Dive
        </GlowButton>
      </div>
    </motion.header>
  )
}
