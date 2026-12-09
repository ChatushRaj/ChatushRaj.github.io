import { Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, PerformanceMonitor, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import { useScene } from '../lib/sceneStore'
import { scenes, type SceneSetup } from './characterConfig'
import Character from './Character'
import Props from './Props'
import { setProgressValue } from './progress'

function CameraRig({ setup, reducedMotion, compact }: { setup: SceneSetup; reducedMotion: boolean; compact: boolean }) {
  const camera = useThree((s) => s.camera)
  const pointer = useThree((s) => s.pointer)
  const target = useState(() => new THREE.Vector3(...setup.target))[0]
  useFrame((_, dt) => {
    const k = reducedMotion ? 1 : 1 - Math.exp(-2.5 * dt)
    // Camera sits DIST times further from its target than the config says (one knob for framing).
    // On phones the hero character stands in the top half of the screen, above the name.
    const heroTop = compact && setup.lookAtPointer && setup.action === 'idle'
    const DIST = heroTop ? 2.15 : compact ? 2.0 : 1.4
    const t = heroTop ? [setup.target[0], -0.4, setup.target[2]] : setup.target
    const x = t[0] + (setup.camera[0] - setup.target[0]) * DIST
    const y = t[1] + (setup.camera[1] - setup.target[1]) * DIST
    const z = t[2] + (setup.camera[2] - setup.target[2]) * DIST
    const px = reducedMotion ? 0 : pointer.x * 0.15
    const py = reducedMotion ? 0 : pointer.y * 0.08
    camera.position.x += (x + px - camera.position.x) * k
    camera.position.y += (y + py - camera.position.y) * k
    camera.position.z += (z - camera.position.z) * k
    target.x += (t[0] - target.x) * k
    target.y += (t[1] - target.y) * k
    target.z += (t[2] - target.z) * k
    camera.lookAt(target)
  })
  return null
}

function ProgressBridge() {
  const { progress } = useProgress()
  useEffect(() => setProgressValue(progress), [progress])
  return null
}

/** Pauses rendering while the tab is hidden or the stage is off screen. */
function VisibilityPause() {
  const setFrameloop = useThree((s) => s.setFrameloop)
  useEffect(() => {
    const on = () => setFrameloop(document.hidden ? 'never' : 'always')
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [setFrameloop])
  return null
}

export default function Stage({ reducedMotion, compact, onContextLost }: { reducedMotion: boolean; compact: boolean; onContextLost?: () => void }) {
  const id = useScene()
  const setup = scenes[id]
  const hi = compact ? 1.25 : 1.5
  const [dpr, setDpr] = useState(hi)
  // On phones the stage is a backdrop: full strength in the hero, dimmed behind text elsewhere.
  const opacity = compact && id !== 'hero' ? 0.6 : 1

  return (
    <div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 lg:left-auto lg:w-[42vw]"
    >
      {/* soft floor glow */}
      <div className="absolute inset-x-[10%] bottom-[8%] h-1/3 rounded-full bg-amber/[0.05] blur-3xl" />
      <Canvas
        shadows={!compact}
        dpr={dpr}
        camera={{ fov: 32, position: setup.camera, near: 0.1, far: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          // Phones can drop the WebGL context under memory pressure: fall back instead of showing a frozen canvas.
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault()
            onContextLost?.()
          })
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
      >
        <PerformanceMonitor onDecline={() => setDpr(compact ? 0.85 : 1)} onIncline={() => setDpr(hi)} flipflops={3} onFallback={() => setDpr(0.75)} />
        <AdaptiveDpr pixelated={false} />
        <VisibilityPause />
        <ProgressBridge />
        <hemisphereLight args={['#f4e9d8', '#16181d', 0.9]} />
        <directionalLight position={[2.5, 4, 3]} intensity={2.2} color="#ffe3bf" castShadow={!compact} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005} />
        <directionalLight position={[-3, 2, -2]} intensity={1.4} color="#c24d63" />
        <pointLight position={[0, 1.4, 1.6]} intensity={0.6} color="#f2b66d" />
        <Suspense fallback={null}>
          <Character setup={setup} reducedMotion={reducedMotion} />
          <Props active={setup.props} />
        </Suspense>
        <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={6} blur={2.4} far={2} resolution={compact ? 256 : 512} frames={reducedMotion ? 1 : Infinity} />
        <CameraRig setup={setup} reducedMotion={reducedMotion} compact={compact} />
      </Canvas>
    </div>
  )
}
