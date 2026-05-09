'use client'
import { motion } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { GlowButton } from '@/components/ui/GlowButton'
import { ParticleField } from '@/components/ui/ParticleField'

export function FinalCTASection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ background: '#02020A' }}
    >
      <ParticleField color="#C0C0C0" count={40} className="z-0" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        <motion.p
          className="font-syne font-extrabold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight"
          style={{ color: '#FFD700', textShadow: '0 0 20px #FFD70088, 0 0 60px #FFD70044' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          The rarest creatures
          <br />
          live at the bottom.
        </motion.p>

        <motion.p
          className="font-grotesk text-xl mb-12"
          style={{ color: 'rgba(255,255,255,0.7)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Start your descent.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <GlowButton variant="gold" onClick={() => signIn('microsoft-entra-id')}>
            Start Your Dive
          </GlowButton>
        </motion.div>
      </div>

      <motion.footer
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,215,0,0.4)' }}>
          Amrita Vishwa Vidyapeetham Chennai
        </p>
        <p className="font-mono text-xs tracking-widest" style={{ color: 'rgba(255,215,0,0.25)' }}>
          CYS Batch 2026–2030
        </p>
      </motion.footer>
    </section>
  )
}
