import type { SceneId } from '../data/profile'

/**
 * If the manifest has a clip named `story` (one continuous video made with
 * scripts/make-story.sh), it plays behind the whole page and follows the overall
 * scroll position; the per-section mapping below is then unused.
 *
 * Otherwise: which video clip plays behind which section. Clips are made with
 * `scripts/make-frames.sh` from the Veo videos and listed in
 * public/frames/manifest.json. A section whose clip is missing falls back
 * to the nearest clip above it, so the site works with any subset.
 */
export const sceneClip: Record<SceneId, string> = {
  hero: 'hero',
  about: 'about',
  education: 'education',
  skills: 'skills',
  projects: 'projects',
  experience: 'about',
  research: 'research',
  certifications: 'education',
  achievements: 'research',
  contact: 'contact',
}

export const sceneOrder: SceneId[] = ['hero', 'about', 'education', 'skills', 'projects', 'experience', 'research', 'certifications', 'achievements', 'contact']

/** How strongly the video shows behind each section (1 = full, 0 = hidden). */
export const sceneVisibility = { hero: 1, contact: 0.85, other: { desktop: 0.6, compact: 0.55 } }

/** Where the subject sits horizontally on wide screens (0 = left, 1 = right), so it clears the text column. */
export const desktopFocusX = 0.66

export interface ClipInfo {
  count: number
  desktop: { w: number; h: number }
  mobile: { w: number; h: number }
}
export interface Manifest {
  version: number
  clips: Record<string, ClipInfo>
}
