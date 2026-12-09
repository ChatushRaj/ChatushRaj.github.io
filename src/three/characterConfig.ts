import type { SceneId } from '../data/profile'

/**
 * Everything model-specific lives here, so swapping the placeholder for the real
 * digital twin (Avaturn + Mixamo) means editing this file only.
 */

/** Logical actions the site asks for. Map each to a clip name inside the GLB. */
export type Action = 'idle' | 'sit' | 'think' | 'present' | 'walk' | 'celebrate' | 'wave'

export const character = {
  url: `${import.meta.env.BASE_URL}models/placeholder-character.${import.meta.env.VITE_PREVIEW ? 'json' : 'glb'}`,
  /** Model is rescaled so it is this tall in scene units (≈ metres). */
  height: 1.8,
  clips: {
    idle: 'Idle',
    sit: 'Sitting',
    think: 'Yes',
    present: 'Idle',
    walk: 'Walking',
    celebrate: 'ThumbsUp',
    wave: 'Wave',
  } satisfies Record<Action, string>,
  /** Clips that play once and hold their last frame. */
  playOnce: ['ThumbsUp', 'Sitting'],
  /** First bone found with one of these names turns toward the pointer. */
  headBones: ['mixamorigHead', 'Head', 'head'],
  /** Optional ARKit blendshapes for blinking (Avaturn exports these). */
  blinkMorphs: ['eyeBlinkLeft', 'eyeBlinkRight', 'eyesClosed'],
  /** Optional chest bone for procedural breathing on top of the clip. */
  breathBones: ['mixamorigSpine2', 'Spine2', 'spine2'],
  credit: 'Placeholder model: “RobotExpressive” by Tomás Laulhé (Quaternius), CC0.',
}

export type PropId = 'desk' | 'laptop' | 'coffee' | 'monitors' | 'books' | 'gradcap' | 'cards' | 'board' | 'path' | 'badges' | 'plinth'

export interface SceneSetup {
  action: Action
  props: PropId[]
  /** Character transform */
  position: [number, number, number]
  rotationY: number
  /** Camera position and look-at target */
  camera: [number, number, number]
  target: [number, number, number]
  lookAtPointer?: boolean
}

export const scenes: Record<SceneId, SceneSetup> = {
  hero: { action: 'idle', props: ['plinth'], position: [0, 0, 0], rotationY: 0.15, camera: [0.2, 1.35, 4.4], target: [0, 1.05, 0], lookAtPointer: true },
  about: { action: 'sit', props: ['desk', 'laptop', 'coffee'], position: [0, 0, 0], rotationY: 0, camera: [2.3, 2.1, 2.7], target: [0, 0.75, 0.25] },
  education: { action: 'sit', props: ['desk', 'books', 'gradcap'], position: [0, 0, 0], rotationY: 0, camera: [-2.3, 2.1, 2.7], target: [0, 0.75, 0.25] },
  skills: { action: 'think', props: ['monitors'], position: [0, 0, 0.2], rotationY: 0.35, camera: [1.2, 1.5, 4.2], target: [0, 1.1, -0.4] },
  projects: { action: 'present', props: ['cards'], position: [0, 0, 0], rotationY: 0.25, camera: [0.4, 1.4, 4.6], target: [0, 1.1, 0] },
  experience: { action: 'walk', props: ['path'], position: [0, 0, 0], rotationY: 0.9, camera: [2.2, 1.5, 3.6], target: [0, 0.9, 0] },
  research: { action: 'think', props: ['board'], position: [0.35, 0, 0.3], rotationY: -0.6, camera: [-0.4, 1.5, 4.4], target: [-0.3, 1.1, -0.3] },
  certifications: { action: 'celebrate', props: ['badges'], position: [0, 0, 0], rotationY: 0.2, camera: [0.3, 1.4, 4.2], target: [0, 1.0, 0] },
  achievements: { action: 'celebrate', props: ['badges'], position: [0, 0, 0], rotationY: -0.2, camera: [-0.3, 1.4, 4.2], target: [0, 1.0, 0] },
  contact: { action: 'wave', props: ['plinth'], position: [0, 0, 0], rotationY: 0, camera: [0, 1.4, 4.0], target: [0, 1.1, 0], lookAtPointer: true },
}
