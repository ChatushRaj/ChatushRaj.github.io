import { useEffect, useState } from 'react'

export interface DeviceProfile {
  reducedMotion: boolean
  finePointer: boolean
  /** Narrow screen (phones, small tablets): portrait frames, character behind the content. */
  compact: boolean
  /** Data saver or a weak device: fewer, smaller frames. */
  light: boolean
}

export function detectDevice(): DeviceProfile {
  const mq = (q: string) => window.matchMedia(q).matches
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4
  return {
    reducedMotion: mq('(prefers-reduced-motion: reduce)'),
    finePointer: mq('(pointer: fine)'),
    compact: !mq('(min-width: 1024px)'),
    light: nav.connection?.saveData === true || lowMemory,
  }
}

export function useDeviceProfile(): DeviceProfile {
  const [p, setP] = useState<DeviceProfile>(() => detectDevice())
  useEffect(() => {
    const update = () =>
      setP((prev) => {
        const next = detectDevice()
        return JSON.stringify(prev) === JSON.stringify(next) ? prev : next
      })
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.addEventListener('resize', update)
    mq.addEventListener('change', update)
    return () => {
      window.removeEventListener('resize', update)
      mq.removeEventListener('change', update)
    }
  }, [])
  return p
}
