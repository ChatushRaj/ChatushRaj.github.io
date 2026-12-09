import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { SkeletonUtils } from 'three-stdlib'
import { character, type SceneSetup } from './characterConfig'

/**
 * One character for the whole page. Clips cross-fade when the scene changes;
 * blinking, breathing and head-follow are layered on top when the model supports them.
 */
export default function Character({ setup, reducedMotion }: { setup: SceneSetup; reducedMotion: boolean }) {
  const gltf = useGLTF(character.url)
  const scene = useMemo(() => SkeletonUtils.clone(gltf.scene), [gltf.scene])
  const root = useRef<THREE.Group>(null)
  const { actions } = useAnimations(gltf.animations, root)
  const current = useRef<string>('')
  const pointer = useThree((s) => s.pointer)

  // Normalise size and put the feet on the floor.
  const { scale, offsetY } = useMemo(() => {
    scene.updateMatrixWorld(true)
    // precise=true measures the skinned (posed) vertices rather than raw geometry bounds
    const box = new THREE.Box3().setFromObject(scene, true)
    const h = box.max.y - box.min.y || 1
    const s = character.height / h
    if (import.meta.env.DEV) console.debug('[character] measured height', h.toFixed(3), 'scale', s.toFixed(4))
    return { scale: s, offsetY: -box.min.y * s }
  }, [scene])

  // Find optional rig parts once.
  const rig = useMemo(() => {
    let head: THREE.Bone | undefined
    let chest: THREE.Bone | undefined
    const blink: { mesh: THREE.Mesh; idx: number[] }[] = []
    scene.traverse((o) => {
      const bone = o as THREE.Bone
      if (bone.isBone && !head && character.headBones.includes(bone.name)) head = bone
      if (bone.isBone && !chest && character.breathBones.includes(bone.name)) chest = bone
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        mesh.castShadow = true
        const dict = mesh.morphTargetDictionary
        if (dict) {
          const idx = character.blinkMorphs.map((n) => dict[n]).filter((i): i is number => i !== undefined)
          if (idx.length) blink.push({ mesh, idx })
        }
      }
    })
    return { head, chest, blink }
  }, [scene])

  // Cross-fade to the clip this scene asks for.
  useEffect(() => {
    const name = character.clips[setup.action]
    const next = actions[name]
    if (!next || current.current === name) return
    const prev = current.current ? actions[current.current] : undefined
    const once = character.playOnce.includes(name)
    next.reset()
    next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity)
    next.clampWhenFinished = once
    next.fadeIn(reducedMotion ? 0 : 0.6).play()
    prev?.fadeOut(reducedMotion ? 0 : 0.6)
    current.current = name
  }, [setup.action, actions, reducedMotion])

  const blinkT = useRef(2)
  const headRot = useRef(new THREE.Euler())

  useFrame((state, dt) => {
    const g = root.current
    if (!g) return
    const k = reducedMotion ? 1 : 1 - Math.exp(-4 * dt)
    // Move/turn toward this scene's mark.
    g.position.x += (setup.position[0] - g.position.x) * k
    g.position.z += (setup.position[2] - g.position.z) * k
    g.rotation.y += (setup.rotationY - g.rotation.y) * k

    if (reducedMotion) return
    const t = state.clock.elapsedTime

    // Head follows the pointer (applied after the mixer has posed the bone).
    if (rig.head) {
      const tx = setup.lookAtPointer ? pointer.x * 0.45 : 0
      const ty = setup.lookAtPointer ? -pointer.y * 0.25 : 0
      headRot.current.y += (tx - headRot.current.y) * 0.08
      headRot.current.x += (ty - headRot.current.x) * 0.08
      rig.head.rotation.y += headRot.current.y
      rig.head.rotation.x += headRot.current.x
    }
    // Subtle extra breathing.
    if (rig.chest) rig.chest.scale.setScalar(1 + Math.sin(t * 1.6) * 0.008)
    // Blink every few seconds.
    if (rig.blink.length) {
      blinkT.current -= dt
      const v = blinkT.current < 0.12 ? Math.sin((blinkT.current / 0.12) * Math.PI) : 0
      if (blinkT.current < 0) blinkT.current = 2.5 + Math.random() * 3
      for (const b of rig.blink) for (const i of b.idx) b.mesh.morphTargetInfluences![i] = Math.max(0, v)
    }
  }) // registered after useAnimations' own frame callback, so it runs after the mixer has posed the rig

  return (
    <group ref={root}>
      <primitive object={scene} scale={scale} position-y={offsetY} />
    </group>
  )
}

useGLTF.preload(character.url)
