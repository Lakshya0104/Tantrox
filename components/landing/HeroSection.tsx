'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'
import { ParticleField } from '@/components/ui/ParticleField'

const OctopusHero = dynamic(
  () => import('@/components/octopus/OctopusHero').then((m) => m.OctopusHero),
  { ssr: false, loading: () => <div className="w-full h-full" /> }
)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export function HeroSection() {
  const [showChevron, setShowChevron] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowChevron(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Light ray background */}
      <div
        className="absolute inset-0 z-0"
        style={{ background: 'linear-gradient(180deg, #E8F4FD 0%, #87CEEB 60%, #4A90C4 100%)' }}
      >
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className="light-ray"
            style={{
              left: `${10 + i * 13}%`,
              top: 0,
              height: `${55 + i * 5}%`,
              animationDelay: `${i * 1.1}s`,
              animationDuration: `${6 + i * 1.3}s`,
              transform: `rotate(${-8 + i * 3}deg)`,
            }}
          />
        ))}
      </div>

      <ParticleField color="#87CEEB" count={60} className="z-0" />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="font-syne font-extrabold text-5xl md:text-7xl mb-2 tracking-tight"
          style={{ color: '#0D3B5E', textShadow: '0 0 40px rgba(255,215,0,0.3)' }}
          variants={itemVariants}
        >
          TANTROX
        </motion.h1>

        <motion.div className="w-64 h-64 md:w-80 md:h-80 my-4" variants={itemVariants}>
          <OctopusHero />
        </motion.div>

        <motion.p
          className="font-syne font-extrabold text-3xl md:text-5xl text-[#0D3B5E] mb-4 leading-tight"
          variants={itemVariants}
        >
          Four years. One system.
          <br />
          <span style={{ color: '#FFD700' }}>No wasted time.</span>
        </motion.p>

        <motion.p
          className="font-grotesk text-lg md:text-xl text-[#1A5276] max-w-xl mb-8 leading-relaxed"
          variants={itemVariants}
        >
          The college operating system that knows your year, your level, and exactly what to do next.
        </motion.p>

        <motion.div variants={itemVariants}>
          <GlowButton variant="ghost" onClick={() => signIn('microsoft-entra-id')}>
            Start Your Dive
          </GlowButton>
        </motion.div>
      </motion.div>

      {showChevron && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="animate-chevron-bounce text-[#0D3B5E] opacity-60">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>
      )}
    </section>
  )
}
