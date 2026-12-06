import { Environment, Lightformer } from '@react-three/drei'

/**
 * No punctual lights — the bottles are lit entirely by lightformers in a
 * custom environment, which is what gives the glass its long soft streaks.
 */
export default function Lights() {
  return (
    <Environment preset="dawn" environmentIntensity={0} background={false} blur={1}>
      <Lightformer intensity={0.4} color="#E3FF74" rotation-x={Math.PI} position={[0, 0, 6]} scale={[10, 10, 1]} />
      <Lightformer intensity={0.3} color="#F5EFED" rotation-x={Math.PI / 2} position={[0, 5, 2]} scale={[10, 10, 1]} />
      <Lightformer intensity={0.3} color="#E3FF74" rotation-x={Math.PI / 2} position={[0, -4, -6]} scale={[10, 10, 1]} />
      <Lightformer intensity={0.3} color="#F5EFED" rotation-y={Math.PI} position={[0, 8, -8]} scale={[10, 10, 1]} />
      <Lightformer intensity={0.1} color="#AAFF00" rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={[20, 0.5, 1]} />
      <Lightformer intensity={0.1} color="#F5EFED" rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 1, 1]} />

      {/* Tall softbox strips either side of camera: these are the long
          vertical highlights running down the shoulders of the glass. */}
      <Lightformer form="rect" intensity={14} color="#FFFDF2" position={[-2.2, 0.5, 3]} rotation-y={Math.PI * 0.15} scale={[0.6, 8, 1]} />
      <Lightformer form="rect" intensity={9} color="#F4FFD6" position={[2.4, 0.5, 2.6]} rotation-y={-Math.PI * 0.18} scale={[0.35, 8, 1]} />
      {/* Warm kicker from behind — lights the oil through the glass. */}
      <Lightformer form="rect" intensity={1.2} color="#E9FF8A" position={[0, 0, -4]} scale={[3, 6, 1]} />
    </Environment>
  )
}
