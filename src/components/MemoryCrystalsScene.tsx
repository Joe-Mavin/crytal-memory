import React, { useMemo, useRef, useState, useEffect, memo } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles, Html, MeshReflectorMaterial, OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, GodRays, Vignette } from '@react-three/postprocessing'
import { MEMORIES, type MemoryItem } from '../data/memories'

// Color palette
const COLORS = {
  amethyst: '#8B5CF6',
  cyan: '#59E8FF',
  cavern: '#020E1F',
  silver: '#CBD5E1',
}

// Utility to create random within range
const rand = (min: number, max: number) => Math.random() * (max - min) + min

type CrystalInfo = MemoryItem & {
  id: number
  color: string
  position: [number, number, number]
}

function useCrystals(count = 18) {
  const crystals = useMemo(() => {
    const arr: (CrystalInfo & { scale: number; shape: number })[] = []
    const total = Math.max(count, MEMORIES.length)
    for (let i = 0; i < total; i++) {
      const mem = MEMORIES[i % MEMORIES.length]
      const angle = (i / count) * Math.PI * 2 + rand(-0.2, 0.2)
      const radius = rand(4, 9)
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = rand(0.5, 3.5)
      const scale = rand(0.6, 1.6)
      const shape = Math.floor(rand(0, 3)) // 0: icosa, 1: octa, 2: dodeca
      const color = mem.color ?? (Math.random() > 0.5 ? COLORS.amethyst : COLORS.cyan)
      arr.push({
        id: i,
        title: mem.title,
        subtitle: mem.subtitle,
        description: mem.description,
        tags: mem.tags,
        link: mem.link,
        color,
        position: [x, y, z],
        scale,
        shape,
      })
    }
    return arr
  }, [count])
  return crystals
}

const Crystal = memo(function Crystal(props: {
  info: CrystalInfo & { scale: number; shape: number }
  selected: boolean
  onClick: (info: CrystalInfo) => void
}) {
  const { info, selected, onClick } = props
  const group = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const baseEmissive = useMemo(() => new THREE.Color(info.color), [info.color])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    // Soft breathing scale and rotation
    const spin = hovered || selected ? 0.015 : 0.003
    group.current.rotation.y += spin
    const s = info.scale * (1 + Math.sin(t + info.id) * 0.03) * (hovered ? 1.05 : 1)
    group.current.scale.setScalar(s)
  })

  const materialProps = {
    color: info.color,
    emissive: info.color,
    emissiveIntensity: hovered || selected ? 1.2 : 0.35,
    metalness: 0.3,
    roughness: 0.25,
  } as const

  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={0.8}>
      <group
        ref={group}
        position={info.position}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
        onClick={(e) => {
          e.stopPropagation()
          onClick(info)
        }}
      >
        {info.shape === 0 && (
          <mesh castShadow>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        )}
        {info.shape === 1 && (
          <mesh castShadow>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        )}
        {info.shape === 2 && (
          <mesh castShadow>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial {...materialProps} />
          </mesh>
        )}
        {/* Subtle internal light */}
        <pointLight color={info.color} intensity={hovered || selected ? 1.6 : 0.8} distance={6} />
      </group>
    </Float>
  )
})

function LightBeams() {
  // Fake volumetric shafts: transparent cylinders with additive blend
  const mat = useMemo(() => new THREE.MeshBasicMaterial({
    color: COLORS.cyan,
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  }), [])

  const beams = useMemo(() => {
    return new Array(6).fill(0).map((_, i) => ({
      x: rand(-6, 6),
      z: rand(-6, 6),
      r: rand(0.3, 0.9),
      h: rand(6, 12),
      rot: rand(-0.2, 0.2),
    }))
  }, [])

  return (
    <group position={[0, 6, 0]}>
      {beams.map((b, i) => (
        <mesh key={i} position={[b.x, 0, b.z]} rotation={[b.rot, 0, 0]} material={mat}>
          <cylinderGeometry args={[b.r, b.r * 0.7, b.h, 24, 1, true]} />
        </mesh>
      ))}
    </group>
  )
}

function Particles() {
  return (
    <Sparkles
      color={COLORS.silver}
      count={450}
      size={2}
      speed={0.15}
      scale={[30, 15, 30]}
      opacity={0.25}
    />
  )
}

function ReflectiveGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <MeshReflectorMaterial
        mirror={0.6}
        blur={[400, 100]}
        mixBlur={1.0}
        mixStrength={2.2}
        minDepthThreshold={0.9}
        maxDepthThreshold={1}
        depthToBlurRatioBias={0.3}
        roughness={0.35}
        metalness={0.2}
        color={COLORS.cavern}
      />
    </mesh>
  )
}

function HoloCard({ info }: { info: CrystalInfo | null }) {
  if (!info) return null
  return (
    <Html
      transform
      distanceFactor={6}
      sprite
      occlude
      className="holo-card"
      position={[0, 1.6, 0]}
      portal={{ current: document.getElementById('root')! }}
    >
      <div className="card">
        <div className="card-title">{info.title}</div>
        <div className="card-sub">{info.subtitle}</div>
        <div className="card-chip" />
      </div>
    </Html>
  )
}

export default function MemoryCrystalsScene() {
  const { camera, scene } = useThree()
  const crystals = useCrystals(22)
  const [selected, setSelected] = useState<CrystalInfo | null>(null)
  const sunRef = useRef<THREE.Mesh>(null)

  // Scene fog & background
  useEffect(() => {
    scene.background = new THREE.Color(COLORS.cavern)
    scene.fog = new THREE.Fog(COLORS.cavern, 6, 48)
    return () => {
      scene.fog = null
    }
  }, [scene])

  // Cinematic camera descent & gentle dolly/pan
  const start = useRef<number>(0)
  useFrame((state) => {
    if (start.current === 0) start.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - start.current

    // Descent from darkness into cavern over first 6 seconds
    const k = Math.min(t / 6, 1)
    const y = THREE.MathUtils.lerp(16, 6.5, k)
    const z = THREE.MathUtils.lerp(28, 12.5, k)

    // Gentle dolly and pan looping
    const dolly = Math.sin(t * 0.15) * 0.7
    const pan = Math.sin(t * 0.1) * 0.3

    camera.position.set(pan, y, z + dolly)
    camera.lookAt(0, 2, 0)
  })

  // Ray events: let clicks close the card when clicking background
  const onBackgroundClick = () => setSelected(null)

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.25} />
      <hemisphereLight color={COLORS.cyan} groundColor={COLORS.cavern} intensity={0.18} />
      <directionalLight
        position={[8, 12, 4]}
        intensity={0.9}
        color={COLORS.amethyst}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-6, 6, -3]} intensity={0.35} color={COLORS.cyan} />

      {/* Fake sun for GodRays above cracks */}
      <mesh ref={sunRef} position={[0, 14, -4]}> 
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color={COLORS.cyan} />
      </mesh>

      {/* Cavern features */}
      <LightBeams />
      <Particles />
      <ReflectiveGround />

      {/* Crystal field */}
      <group onClick={onBackgroundClick}>
        {crystals.map((c) => (
          <Crystal
            key={c.id}
            info={c}
            selected={selected?.id === c.id}
            onClick={(info) => setSelected(info)}
          />
        ))}
      </group>

      {/* Holographic info card anchored to selected crystal */}
      {selected && (
        <group position={selected.position}>
          <HoloCard info={selected} />
        </group>
      )}

      {/* Postprocessing for glow and god rays */}
      <EffectComposer>
        <Bloom intensity={1.4} luminanceThreshold={0.18} luminanceSmoothing={0.88} mipmapBlur />
        {sunRef.current && (
          <GodRays sun={sunRef.current} exposure={0.2} decay={0.95} weight={0.6} density={0.9} samples={60} clampMax={1} />
        )}
        <Vignette eskil={false} offset={0.1} darkness={0.6} />
      </EffectComposer>

      {/* Controls (limited) */}
      <OrbitControls enableRotate={false} enablePan={false} enableZoom={false} />
    </>
  )
}
