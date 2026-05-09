'use client'
import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { OctopusBody } from './OctopusBody'

function Scene({ hovering }: { hovering: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 4, 2]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-2, -1, -2]} intensity={0.3} color="#001133" />
      <Environment preset="night" />
      <OctopusBody hovering={hovering} />
    </>
  )
}

export function OctopusHero() {
  const [hovering, setHovering] = useState(false)

  return (
    <div
      className="w-full h-full"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 2.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <Scene hovering={hovering} />
        </Suspense>
      </Canvas>
    </div>
  )
}
