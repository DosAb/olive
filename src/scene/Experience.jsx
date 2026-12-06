import { useState } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Lights from './Lights'
import ProductStage from './ProductStage'

/**
 * The turntable canvas for the "Choose your size" section.
 * Below 500px the model spins on its own rather than fighting page scroll.
 */
export default function Experience({ onReady }) {
  const [orbit, setOrbit] = useState(true)
  const [scale, setScale] = useState(1)
  const [offsetY, setOffsetY] = useState(0)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1025px)', () => {
      setScale(1)
      setOffsetY(0)
      setOrbit(true)
    })
    mm.add('(min-width: 501px) and (max-width: 1024px)', () => {
      setScale(0.95)
      setOffsetY(0.1)
      setOrbit(true)
    })
    // Phones get close to full size — the model is the section here, and
    // there is no side-by-side panel competing with it for width.
    mm.add('(max-width: 500px)', () => {
      setScale(0.9)
      setOffsetY(0.05)
      setOrbit(false)
    })

    return () => mm.revert()
  })

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, outputColorSpace: THREE.SRGBColorSpace, alpha: true }}
      camera={{ fov: 50, position: [0, 0.2, 1.8], near: 0.1, far: 100 }}
      onCreated={onReady}
    >
      <OrbitControls
        enabled={orbit}
        target={[0, 0, 0]}
        enablePan={false}
        enableZoom={false}
        minDistance={0.7}
        maxDistance={10}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.72}
      />

      <group position={[0, offsetY - 0.05, 0]} scale={scale}>
        <Lights />
        <ProductStage idle={!orbit} />
      </group>
    </Canvas>
  )
}
