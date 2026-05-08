import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        grotesk: ['var(--font-space-grotesk)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      colors: {
        zone: {
          bg: 'var(--zone-bg)',
          accent: 'var(--zone-accent)',
          text: 'var(--zone-text)',
          glow: 'var(--zone-glow)',
          particle: 'var(--zone-particle)',
        },
        surface: {
          bg: '#E8F4FD',
          accent: '#FFD700',
          text: '#0D3B5E',
          glow: '#F0E68C',
        },
        twilight: {
          bg: '#0D3B5E',
          accent: '#4ECDC4',
          text: '#E8F4FD',
          glow: '#20B2AA',
        },
        midnight: {
          bg: '#050810',
          accent: '#00D4FF',
          text: '#E8F4FD',
          glow: '#7C3AED',
        },
        abyss: {
          bg: '#02020A',
          accent: '#FFD700',
          text: '#FFFFFF',
          glow: '#FFD700',
        },
      },
      animation: {
        'bob': 'bob 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'ray': 'ray 8s ease-in-out infinite',
        'particle-drift': 'particleDrift 6s ease-in-out infinite',
        'chevron-bounce': 'chevronBounce 1.5s ease-in-out infinite',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(1px)' },
        },
        ray: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleX(1)' },
          '50%': { opacity: '0.6', transform: 'scaleX(1.1)' },
        },
        particleDrift: {
          '0%': { transform: 'translateY(0px) translateX(0px)', opacity: '0.4' },
          '50%': { transform: 'translateY(-20px) translateX(5px)', opacity: '0.8' },
          '100%': { transform: 'translateY(-40px) translateX(-3px)', opacity: '0' },
        },
        chevronBounce: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.5' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
