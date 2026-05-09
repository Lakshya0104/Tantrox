'use client'
import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface TentacleSegmentProps {
  index: number
}

export function TentacleSegment({ index }: TentacleSegmentProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const angle = (index / 8) * Math.PI * 2

  const curve = useMemo(() => {
    const points: THREE.Vector3[] = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      const r = 0.28 + t * 0.75
      const x = Math.cos(angle) * r
      const y = -0.45 - t * 1.3 + Math.sin(t * Math.PI) * 0.15
      const z = Math.sin(angle) * r
      points.push(new THREE.Vector3(x, y, z))
    }
    return new THREE.CatmullRomCurve3(points)
  }, [angle])

  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 24, 0.038, 8, false),
    [curve]
  )

  const suctionPositions = useMemo(() => curve.getPoints(8).slice(2), [curve])

  useEffect(() => () => { tubeGeom.dispose() }, [tubeGeom])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const mat = meshRef.current.material as THREE.MeshStandardMaterial
    mat.emissiveIntensity = 0.25 + Math.sin(clock.elapsedTime * 1.6 + index * 0.9) * 0.25
  })

  return (
    <group>
      <mesh ref={meshRef} geometry={tubeGeom}>
        <meshStandardMaterial
          color="#C05500"
          emissive="#FF7700"
          emissiveIntensity={0.3}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>
      {suctionPositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.022, 6, 6]} />
          <meshStandardMaterial
            color="#FF9944"
            emissive="#FF6600"
            emissiveIntensity={0.4}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}
