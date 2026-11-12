import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { pointer, story, view } from '../store'
import { easeInOutCubic, lerp, seeded } from '../lib/timeline'
import Foxbat from './Foxbat'
import { CAMERA } from './story'

const FOV = 35
const HALF_FOV = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const pick = (shot) => (view.portrait && shot.portrait ? shot.portrait : shot)

function segment(frames, p) {
  if (p <= frames[0].t) return { a: frames[0].s, b: frames[0].s, f: 0 }
  for (let i = 0; i < frames.length - 1; i++) {
    if (p <= frames[i + 1].t) {
      return { a: frames[i].s, b: frames[i + 1].s, f: (p - frames[i].t) / (frames[i + 1].t - frames[i].t) }
    }
  }
  const last = frames[frames.length - 1].s
  return { a: last, b: last, f: 1 }
}

function CameraRig() {
  const parallax = useRef({ x: 0, y: 0 })

  useFrame(({ camera, size }, dt) => {
    const aspect = size.width / size.height
    view.portrait = aspect < 0.95

    const { a, b, f } = segment(CAMERA, story.current)
    const e = easeInOutCubic(f)
    const A = pick(a)
    const B = pick(b)
    const par = parallax.current
    const k = 1 - Math.exp(-dt * 3)
    par.x += (pointer.x - par.x) * k
    par.y += (pointer.y - par.y) * k

    const look = [0, 1, 2].map((i) => lerp(A.look[i], B.look[i], e))
    const offset = [0, 1, 2].map((i) => lerp(A.pos[i], B.pos[i], e) - look[i])
    const dist = Math.hypot(...offset)

    // Pull back until the shot's required width/height is visible.
    const visH = 2 * dist * HALF_FOV
    const zoom = Math.max(1, lerp(A.fitW, B.fitW, e) / (visH * aspect), lerp(A.fitH, B.fitH, e) / visH)

    camera.position.set(
      look[0] + offset[0] * zoom + par.x * 1.4,
      look[1] + offset[1] * zoom + par.y * 0.9,
      look[2] + offset[2] * zoom,
    )
    camera.lookAt(look[0], look[1], look[2])
  })

  return null
}

// Fixed star field on a far shell; brightens as the sky darkens with altitude.
function Stars() {
  const mat = useRef()
  const positions = useMemo(() => {
    const rnd = seeded(2504)
    const out = new Float32Array(900 * 3)
    for (let i = 0; i < 900; i++) {
      const u = rnd() * 2 - 1
      const th = rnd() * Math.PI * 2
      const r = Math.sqrt(1 - u * u)
      out.set([r * Math.cos(th) * 400, u * 400, r * Math.sin(th) * 400], i * 3)
    }
    return out
  }, [])
  useFrame(() => (mat.current.opacity = 0.25 + 0.65 * Math.min(1, story.current)))
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial ref={mat} color="#dfe8ff" size={1.6} sizeAttenuation={false} transparent depthWrite={false} />
    </points>
  )
}

export default function Scene() {
  // Stop rendering once the story has scrolled out of view.
  const [active, setActive] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(document.getElementById('story'))
    return () => io.disconnect()
  }, [])

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
      camera={{ fov: FOV, position: [27, -4, 29], near: 0.5, far: 1000 }}
    >
      <ambientLight intensity={0.35} color="#8fa6d8" />
      {/* Moonlight from ahead and above the nose. */}
      <directionalLight position={[14, 22, 10]} intensity={2.6} color="#cfdcff" />
      <Stars />
      <Suspense fallback={null}>
        <Foxbat />
      </Suspense>
      {/* Procedural lighting — no HDR download needed. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#05070b']} />
        <Lightformer form="rect" intensity={2.4} color="#cfdcff" position={[0, 12, 0]} rotation-x={Math.PI / 2} scale={[30, 14, 1]} />
        <Lightformer form="rect" intensity={3.2} color="#9fb8ff" position={[14, 3, -8]} rotation-y={-Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ff9a5a" position={[-14, -2, 0]} rotation-y={Math.PI / 2} scale={[8, 5, 1]} />
        <Lightformer form="rect" intensity={0.7} color="#4d6aa8" position={[0, -10, 0]} rotation-x={-Math.PI / 2} scale={[30, 14, 1]} />
      </Environment>
      <CameraRig />
    </Canvas>
  )
}
