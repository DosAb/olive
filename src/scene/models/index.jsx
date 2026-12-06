import * as THREE from 'three'
import { useGLTF, useTexture, MeshTransmissionMaterial } from '@react-three/drei'

// ── helpers ───────────────────────────────────────────────────
// Every GLB in public/models is a single-mesh export, so the geometry
// is always the first child.

function useGeometry(path) {
  return useGLTF(path).scene.children[0].geometry
}

function useLabelTexture(path) {
  const texture = useTexture(path)
  texture.flipY = false
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Matches .sizes background in the stylesheet.
const SECTION_BG = new THREE.Color('#f5ead8')

// Shared glass treatment for the two bottle SKUs: thick, polished green
// glass full of oil. The colour comes mostly from attenuation (light
// travelling through the oil-filled body), so the edges stay bright and
// the middle reads as deep olive, like the product shots.
const GLASS = {
  meshPhysicalMaterial: false,
  transmissionSampler: false,
  backside: true,
  backsideThickness: 0.4,
  samples: 8,
  resolution: 512,
  transmission: 1,
  roughness: 0,
  ior: 1.5,
  thickness: 0.8,
  chromaticAberration: 0.04,
  anisotropy: 0.1,
  distortion: 0,
  color: '#cfe8a0',
  attenuationColor: '#4d7410',
  attenuationDistance: 0.9,
  clearcoat: 1,
  clearcoatRoughness: 0,
  specularIntensity: 1,
  envMapIntensity: 1.6,
  // The canvas is transparent, so give transmission the section colour to
  // refract instead of black.
  background: SECTION_BG,
}

const SCALE = 2

// ── 750 ml glass bottle ───────────────────────────────────────
export function Bottle750ml() {
  const body = useGeometry('/models/750ml.glb')
  const label = useGeometry('/models/750ml-label.glb')
  const cap = useGeometry('/models/750ml-cup.glb')
  const labelMap = useLabelTexture('/textures/750ml-front.jpg')

  return (
    <group rotation-y={-Math.PI / 2}>
      <mesh scale={SCALE} geometry={body}>
        <MeshTransmissionMaterial {...GLASS} />
      </mesh>
      <mesh scale={SCALE} geometry={label}>
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.3} map={labelMap} />
      </mesh>
      <mesh scale={SCALE} geometry={cap}>
        <meshStandardMaterial color="#4B6050" roughness={0.3} />
      </mesh>
    </group>
  )
}

// ── 1 L glass bottle ──────────────────────────────────────────
export function Bottle1L() {
  const body = useGeometry('/models/olive1l.glb')
  const front = useGeometry('/models/olive1lFrontLabel.glb')
  const back = useGeometry('/models/olive1lBackLabel.glb')
  const cap = useGeometry('/models/olive1lCup.glb')
  const frontMap = useLabelTexture('/textures/1l-front.jpg')
  const backMap = useLabelTexture('/textures/1l-back.jpg')

  return (
    <group rotation-y={Math.PI / 2}>
      <mesh scale={SCALE} geometry={body}>
        <MeshTransmissionMaterial {...GLASS} />
      </mesh>
      <mesh scale={SCALE} geometry={front}>
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.3} map={frontMap} />
      </mesh>
      <mesh scale={SCALE} geometry={back}>
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.3} map={backMap} />
      </mesh>
      <mesh scale={SCALE} geometry={cap}>
        <meshStandardMaterial roughness={0.5} metalness={0.93} color="#E7CE1E" />
      </mesh>
    </group>
  )
}

// ── 1 L tin ───────────────────────────────────────────────────
export function Tin1L() {
  const body = useGeometry('/models/tin.glb')
  const metal = useGeometry('/models/tin-metal.glb')
  const plastic = useGeometry('/models/tin-plastic.glb')
  const map = useLabelTexture('/textures/1l-tin.jpg')

  return (
    <group>
      <mesh scale={SCALE} geometry={body}>
        <meshStandardMaterial roughness={0.3} map={map} />
      </mesh>
      <mesh scale={SCALE} geometry={metal}>
        <meshStandardMaterial roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh scale={SCALE} geometry={plastic}>
        <meshStandardMaterial color="#E70126" roughness={0.5} metalness={0} />
      </mesh>
    </group>
  )
}

// ── 5 L PET jug ───────────────────────────────────────────────
export function Jug5L() {
  const body = useGeometry('/models/5l-mar.glb')
  const label = useGeometry('/models/5l-mar-label.glb')
  const cap = useGeometry('/models/5l-mar-cup.glb')
  const map = useLabelTexture('/textures/5l.jpg')

  return (
    <group rotation-y={-Math.PI / 2}>
      <mesh scale={SCALE} geometry={body}>
        <MeshTransmissionMaterial
          color="#FFD884"
          roughness={0.1}
          thickness={3}
          transmission={0.95}
          ior={0.5}
          clearcoat={1}
        />
      </mesh>
      <mesh scale={SCALE} geometry={label}>
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.3} map={map} />
      </mesh>
      <mesh scale={SCALE} geometry={cap}>
        <meshStandardMaterial color="#111111" roughness={0.3} />
      </mesh>
    </group>
  )
}

// ── 5 L tin ───────────────────────────────────────────────────
export function Tin5L() {
  const body = useGeometry('/models/5l-tin.glb')
  const metal = useGeometry('/models/5l-tin-metall.glb')
  const plastic = useGeometry('/models/5l-tin-plastic.glb')

  const map = useTexture('/textures/5l-tin.jpg')
  map.flipY = false
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping

  return (
    <group>
      <mesh scale={SCALE} geometry={body}>
        <meshStandardMaterial roughness={0.3} map={map} />
      </mesh>
      <mesh scale={SCALE} geometry={metal}>
        <meshStandardMaterial roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh scale={SCALE} geometry={plastic}>
        <meshStandardMaterial color="#E70126" roughness={0.5} metalness={0} />
      </mesh>
    </group>
  )
}

// Keyed by the ids in data/products.js
export const MODELS = {
  '750ml': Bottle750ml,
  liter: Bottle1L,
  '1literTin': Tin1L,
  '5l': Jug5L,
  '5literTin': Tin5L,
}

// Warm the cache so switching formats doesn't stall on a fetch.
export function preloadModels() {
  ;[
    '/models/750ml.glb',
    '/models/750ml-label.glb',
    '/models/750ml-cup.glb',
    '/models/olive1l.glb',
    '/models/olive1lFrontLabel.glb',
    '/models/olive1lBackLabel.glb',
    '/models/olive1lCup.glb',
    '/models/tin.glb',
    '/models/tin-metal.glb',
    '/models/tin-plastic.glb',
    '/models/5l-mar.glb',
    '/models/5l-mar-label.glb',
    '/models/5l-mar-cup.glb',
    '/models/5l-tin.glb',
    '/models/5l-tin-metall.glb',
    '/models/5l-tin-plastic.glb',
  ].forEach(useGLTF.preload)
}
