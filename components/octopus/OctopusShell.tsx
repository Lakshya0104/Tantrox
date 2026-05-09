'use client'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OctopusBody } from './OctopusBody'

function MiniScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 2, 1]} intensity={0.6} />
      <OctopusBody />
    </>
  )
}

export function OctopusShell() {
  return (
    <div className="fixed bottom-6 right-6 w-20 h-20 z-40 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 2.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          <MiniScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
