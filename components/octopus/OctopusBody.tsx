'use client'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'
import { TentacleSegment } from './TentacleSegment'

interface OctopusBodyProps {
  hovering?: boolean
}

export function OctopusBody({ hovering = false }: OctopusBodyProps) {
  const groupRef = useRef<THREE.Group>(null)

  const { spreadScale } = useSpring({
    spreadScale: hovering ? 1.18 : 1,
    config: { tension: 100, friction: 18 },
  })

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.06
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.08
  })

  return (
    <group ref={groupRef}>
      {/* Main head dome */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.52, 48, 48]} />
        <meshStandardMaterial color="#D8D8D8" metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Circuit visor panel */}
      <mesh position={[0, 0.05, 0.38]}>
        <circleGeometry args={[0.28, 32]} />
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.3}
          roughness={0.05}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.18, 0.18, 0.44]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color="#00AAFF" emissive="#0055FF" emissiveIntensity={3} transparent opacity={0.9} />
      </mesh>
      <pointLight position={[-0.18, 0.18, 0.58]} color="#0066FF" intensity={2} distance={1.8} />

      {/* Right eye */}
      <mesh position={[0.18, 0.18, 0.44]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color="#00AAFF" emissive="#0055FF" emissiveIntensity={3} transparent opacity={0.9} />
      </mesh>
      <pointLight position={[0.18, 0.18, 0.58]} color="#0066FF" intensity={2} distance={1.8} />

      {/* Body ambient glow */}
      <pointLight position={[0, 0, 0]} color="#002266" intensity={0.8} distance={2.5} />

      {/* 8 Tentacles wrapped in animated scale group */}
      <animated.group scale={spreadScale}>
        {Array.from({ length: 8 }, (_, i) => (
          <TentacleSegment key={i} index={i} />
        ))}
      </animated.group>
    </group>
  )
}
