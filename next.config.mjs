/** @type {import('next').NextConfig} */
const config = {
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  experimental: {
    optimizePackageImports: ['framer-motion', 'gsap'],
  },
}

export default config
