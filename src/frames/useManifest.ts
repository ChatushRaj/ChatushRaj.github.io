import { useEffect, useState } from 'react'
import type { Manifest } from './config'

/** Loads public/frames/manifest.json. `null` means no clips yet (or none usable). */
export function useManifest() {
  const [m, setM] = useState<Manifest | null | undefined>(undefined)
  useEffect(() => {
    let live = true
    fetch(`${import.meta.env.BASE_URL}frames/manifest.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: Manifest | null) => live && setM(j && Object.keys(j.clips ?? {}).length ? j : null))
      .catch(() => live && setM(null))
    return () => {
      live = false
    }
  }, [])
  return m // undefined while loading
}
