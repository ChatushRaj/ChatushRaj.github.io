import { useSyncExternalStore } from 'react'
import type { SceneId } from '../data/profile'

/** Tiny global store: which section the visitor is looking at. Read by the 3D stage. */
let current: SceneId = 'hero'
const listeners = new Set<() => void>()

export function setScene(id: SceneId) {
  if (id === current) return
  current = id
  listeners.forEach((l) => l())
}

export function getScene() {
  return current
}

export function subscribeScene(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useScene() {
  return useSyncExternalStore(subscribeScene, getScene, getScene)
}
