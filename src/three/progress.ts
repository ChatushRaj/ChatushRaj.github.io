import { useSyncExternalStore } from 'react'

// Loading progress of the 3D assets, kept outside three.js so the loader screen
// can read it without pulling the 3D bundle into the first page load.
let value = 0
const subs = new Set<() => void>()
export const setProgressValue = (v: number) => {
  value = v
  subs.forEach((s) => s())
}
export const useProgressValue = () =>
  useSyncExternalStore(
    (s) => (subs.add(s), () => subs.delete(s)),
    () => value,
    () => value,
  )
