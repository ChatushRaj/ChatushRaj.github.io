import { useEffect, useState, useSyncExternalStore } from 'react'

export type RenderMode = 'full' | 'lite'

export interface DeviceProfile {
  mode: RenderMode
  reducedMotion: boolean
  finePointer: boolean
  /** Narrow screen (phones, tablets): the 3D stage sits behind the content instead of beside it. */
  compact: boolean
  reason: string
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Decides whether this device gets the live 3D stage or the lightweight version.
 * Live 3D needs WebGL, no reduced-motion preference, no data saver, and not an
 * obviously weak machine. Phones and tablets get it too, in a lighter setup.
 */
/** A visitor can switch 3D on themselves ("Try 3D"), overriding the automatic choice. */
let forced = false
const subs = new Set<() => void>()
export function force3D() {
  forced = true
  subs.forEach((s) => s())
}
const useForced = () =>
  useSyncExternalStore(
    (s) => (subs.add(s), () => subs.delete(s)),
    () => forced,
    () => forced,
  )

export function detectDevice(): DeviceProfile {
  const mq = (q: string) => window.matchMedia(q).matches
  const reducedMotion = mq('(prefers-reduced-motion: reduce)')
  const finePointer = mq('(pointer: fine)')
  const wide = mq('(min-width: 1024px)')
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4
  const fewCores = (navigator.hardwareConcurrency ?? 8) < 4
  const saveData = nav.connection?.saveData === true
  const param = new URLSearchParams(location.search).get('3d')

  let reason = 'ok'
  if (param === 'off') reason = 'forced off'
  else if (param === 'on' || forced) reason = 'forced on'
  else if (reducedMotion) reason = 'reduced motion'
  else if (saveData) reason = 'data saver'
  else if (lowMemory || fewCores) reason = 'low-power device'
  else if (!hasWebGL()) reason = 'no WebGL'
  if (reason !== 'forced off' && reason !== 'forced on' && reason !== 'ok' && forced) reason = 'forced on'

  const mode: RenderMode = reason === 'ok' || reason === 'forced on' ? 'full' : 'lite'
  return { mode, reducedMotion, finePointer, compact: !wide, reason }
}

export function useDeviceProfile(): DeviceProfile {
  const isForced = useForced()
  const [p, setP] = useState<DeviceProfile>(() => detectDevice())
  useEffect(() => setP(detectDevice()), [isForced])
  useEffect(() => {
    const onResize = () => setP(detectDevice())
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.addEventListener('resize', onResize)
    mq.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      mq.removeEventListener('change', onResize)
    }
  }, [])
  return p
}
