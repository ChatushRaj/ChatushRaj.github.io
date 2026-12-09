import { useSyncExternalStore } from 'react'

/** Loading progress (0–100) of the hero frames, read by the loader screen. */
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
