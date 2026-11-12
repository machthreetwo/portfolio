import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { markSceneReady, pointer, story } from '../store'
import { clamp01, seeded } from '../lib/timeline'

const MODEL = `${import.meta.env.BASE_URL}foxbat.glb`
const AMBER = new THREE.Color('#ff5a14')
const CORE = new THREE.Color('#ffb060')

// Engine nozzle exits in model space (metres; nose is +X, up is +Y).
const NOZZLES = [
  [-9.875, -0.05, 0.8],
  [-9.875, -0.05, -0.8],
]

// A plume is a lathe profile [distance aft, radius], pointing down -X.
function plumeGeometry(profile, segments) {
  const pts = profile.map(([d, r]) => new THREE.Vector2(r, d))
  const g = new THREE.LatheGeometry(pts, segments)
  g.rotateZ(Math.PI / 2) // lathe axis +Y → -X
  return g
}

function Afterburner({ position, phase }) {
  const group = useRef()
  const light = useRef()
  const outer = useMemo(() => plumeGeometry([[0, 0.56], [1.3, 0.5], [3.4, 0.3], [6, 0]], 12), [])
  const inner = useMemo(() => plumeGeometry([[0, 0.4], [1.2, 0.3], [3.2, 0]], 8), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    // Throttle follows the climb: idle glow on the runway, full burner by Mach 1.
    const throttle = 0.35 + 0.65 * clamp01(story.current / 0.3)
    const flicker = 1 + 0.07 * Math.sin(t * 53 + phase) + 0.04 * Math.sin(t * 89 + phase * 2)
    group.current.scale.set(throttle * flicker, 0.9 + 0.1 * flicker, 0.9 + 0.1 * flicker)
    light.current.intensity = 60 * throttle * flicker
  })

  return (
    <group position={position}>
      <group ref={group}>
        <mesh geometry={outer}>
          <meshBasicMaterial color={AMBER} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh geometry={inner}>
          <meshBasicMaterial color={CORE} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <pointLight ref={light} position={[-1.2, 0, 0]} color="#ff7a2a" distance={14} decay={2} />
    </group>
  )
}

// Thin streaks rushing past the airframe; their speed and length follow Mach.
const STREAKS = 140
const BOX = { x: 150, y: 46, z: 70 }

function Streaks() {
  const mesh = useRef()
  const seeds = useMemo(() => {
    const rnd = seeded(32)
    return Array.from({ length: STREAKS }, () => {
      // Keep a clear tunnel around the aircraft.
      let y, z
      do {
        y = (rnd() - 0.5) * BOX.y
        z = (rnd() - 0.5) * BOX.z
      } while (Math.abs(y) < 4 && Math.abs(z) < 9)
      return { x: rnd() * BOX.x, y, z, speed: 0.6 + rnd() * 0.8 }
    })
  }, [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const travel = useRef(0)

  useFrame((_, dt) => {
    const mach = clamp01(story.current) * 3.2
    travel.current += dt * (8 + mach * 30)
    const len = 0.6 + mach * 1.6
    seeds.forEach((s, i) => {
      const x = BOX.x / 2 - ((s.x + travel.current * s.speed) % BOX.x)
      dummy.position.set(x, s.y, s.z)
      dummy.scale.set(len * s.speed, 1, 1)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.material.opacity = 0.12 + 0.1 * clamp01(mach / 3.2)
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, STREAKS]} frustumCulled={false}>
      <boxGeometry args={[1, 0.03, 0.03]} />
      <meshBasicMaterial color="#b9c8e6" transparent opacity={0.15} depthWrite={false} />
    </instancedMesh>
  )
}

export default function Foxbat() {
  const { scene } = useGLTF(MODEL)
  const body = useRef()

  useEffect(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return
      const m = o.material
      m.flatShading = true
      m.envMapIntensity = 1.6
      if (m.name === 'NickelSteel') {
        m.color.set('#a3a6ad')
        m.metalness = 0.72
        m.roughness = 0.42
      }
      if (m.name === 'Accent') {
        m.emissive.copy(AMBER)
        m.emissiveIntensity = 2
      }
      m.needsUpdate = true
    })
    markSceneReady()
  }, [scene])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const p = clamp01(story.current)
    const k = 1 - Math.exp(-dt * 3)
    const b = body.current
    // Climb angle grows with the story; pointer adds a little bank.
    const pitch = THREE.MathUtils.degToRad(3 + 4 * p) + Math.sin(t * 0.7) * 0.012
    const roll = pointer.x * 0.16 + Math.sin(t * 0.5) * 0.03
    b.rotation.z += (pitch - b.rotation.z) * k
    b.rotation.x += (roll - b.rotation.x) * k
    b.position.y = Math.sin(t * 0.9) * 0.18
  })

  return (
    <>
      <group ref={body}>
        <primitive object={scene} />
        {NOZZLES.map((pos, i) => (
          <Afterburner key={i} position={pos} phase={i * 1.7} />
        ))}
      </group>
      <Streaks />
    </>
  )
}

useGLTF.preload(MODEL)
