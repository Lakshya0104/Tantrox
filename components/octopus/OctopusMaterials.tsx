'use client'
import { useMemo } from 'react'
import * as THREE from 'three'

export function useOctopusMaterials() {
  return useMemo(
    () => ({
      head: new THREE.MeshStandardMaterial({
        color: '#D8D8D8',
        metalness: 0.85,
        roughness: 0.15,
        envMapIntensity: 1.2,
      }),
      visor: new THREE.MeshStandardMaterial({
        color: '#0a1628',
        metalness: 0.3,
        roughness: 0.05,
        transparent: true,
        opacity: 0.7,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: '#00AAFF',
        emissive: new THREE.Color('#0055FF'),
        emissiveIntensity: 3,
        transparent: true,
        opacity: 0.92,
      }),
      tentacle: new THREE.MeshStandardMaterial({
        color: '#C05500',
        emissive: new THREE.Color('#FF7700'),
        emissiveIntensity: 0.35,
        roughness: 0.75,
        metalness: 0.05,
      }),
      suctionCup: new THREE.MeshStandardMaterial({
        color: '#FF9944',
        emissive: new THREE.Color('#FF6600'),
        emissiveIntensity: 0.4,
        roughness: 0.6,
      }),
    }),
    []
  )
}
