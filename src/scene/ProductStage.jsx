import { Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import useProduct from '../stores/useProduct'
import { MODELS, preloadModels } from './models'

preloadModels()

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Holds the active format and animates the handover between formats:
 * the outgoing model shrinks and spins away, the incoming one springs in.
 */
export default function ProductStage({ idle = false }) {
  const product = useProduct((state) => state.product)
  const [shown, setShown] = useState(product)
  const group = useRef(null)
  const camera = useThree((state) => state.camera)

  useGSAP(
    () => {
      if (shown === product) return

      const node = group.current
      if (!node) return

      // Orbit controls move the camera, not the model, so "front" is
      // wherever the camera currently sits around the Y axis.
      const facing = Math.atan2(camera.position.x, camera.position.z)

      if (reduced()) {
        setShown(product)
        node.rotation.y = facing
        return
      }

      gsap
        .timeline()
        .to(node.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.26, ease: 'power2.in' })
        .to(
          node.rotation,
          { y: node.rotation.y + Math.PI * 0.55, duration: 0.26, ease: 'power2.in' },
          0
        )
        .add(() => {
          setShown(product)
          // Continue the spin from behind so the new model always lands
          // facing the camera instead of inheriting the accumulated turn.
          node.rotation.y = facing - Math.PI * 0.45
        })
        .to(node.scale, { x: 1, y: 1, z: 1, duration: 0.55, ease: 'back.out(1.5)' })
        .to(node.rotation, { y: facing, duration: 0.55, ease: 'power3.out' }, '<')
    },
    { dependencies: [product, camera] }
  )

  // Slow turntable when the user isn't driving it themselves.
  useFrame((_, delta) => {
    if (idle && group.current) group.current.rotation.y += delta * 0.45
  })

  const Model = MODELS[shown]

  return (
    <group ref={group}>
      <Float rotationIntensity={0} speed={0.8} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
        <Suspense fallback={null}>{Model ? <Model /> : null}</Suspense>
      </Float>
    </group>
  )
}
