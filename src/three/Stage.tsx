import { Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, PerformanceMonitor, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import { useScene } from '../lib/sceneStore'
import { scenes, type SceneSetup } from './characterConfig'
import Character from './Character'
import Props from './Props'
import { setProgressValue } from './progress'

function CameraRig({ setup, reducedMotion }: { setup: SceneSetup; reducedMotion: boolean }) {
  const camera = useThree((s) => s.camera)
  const pointer = useThree((s) => s.pointer)
  const target = useState(() => new THREE.Vector3(...setup.target))[0]
  useFrame((_, dt) => {
    const k = reducedMotion ? 1 : 1 - Math.exp(-2.5 * dt)
    // Camera sits DIST times further from its target than the config says (one knob for framing).
    const DIST = 1.4
    const x = setup.target[0] + (setup.camera[0] - setup.target[0]) * DIST
    const y = setup.target[1] + (setup.camera[1] - setup.target[1]) * DIST
    const z = setup.target[2] + (setup.camera[2] - setup.target[2]) * DIST
    const px = reducedMotion ? 0 : pointer.x * 0.15
    const py = reducedMotion ? 0 : pointer.y * 0.08
    camera.position.x += (x + px - camera.position.x) * k
    camera.position.y += (y + py - camera.position.y) * k
    camera.position.z += (z - camera.position.z) * k
    target.x += (setup.target[0] - target.x) * k
    target.y += (setup.target[1] - target.y) * k
    target.z += (setup.target[2] - target.z) * k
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

export default function Stage({ reducedMotion }: { reducedMotion: boolean }) {
  const id = useScene()
  const setup = scenes[id]
  const [dpr, setDpr] = useState(1.5)

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-[42vw] lg:block">
      {/* soft floor glow */}
      <div className="absolute inset-x-[10%] bottom-[8%] h-1/3 rounded-full bg-amber/[0.05] blur-3xl" />
      <Canvas
        shadows
        dpr={dpr}
        camera={{ fov: 32, position: setup.camera, near: 0.1, far: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} flipflops={3} onFallback={() => setDpr(0.85)} />
        <AdaptiveDpr pixelated={false} />
        <VisibilityPause />
        <ProgressBridge />
        <hemisphereLight args={['#f4e9d8', '#16181d', 0.9]} />
        <directionalLight position={[2.5, 4, 3]} intensity={2.2} color="#ffe3bf" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005} />
        <directionalLight position={[-3, 2, -2]} intensity={1.4} color="#c24d63" />
        <pointLight position={[0, 1.4, 1.6]} intensity={0.6} color="#f2b66d" />
        <Suspense fallback={null}>
          <Character setup={setup} reducedMotion={reducedMotion} />
          <Props active={setup.props} />
        </Suspense>
        <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={6} blur={2.4} far={2} resolution={512} frames={reducedMotion ? 1 : Infinity} />
        <CameraRig setup={setup} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
