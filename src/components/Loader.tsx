import { useEffect, useState } from 'react'
import { useProgressValue } from '../three/progress'

/**
 * Intro screen. It never blocks the page for long: it leaves once fonts are ready
 * and the 3D model has loaded, or after 2.5 s, whichever comes first.
 */
export default function Loader({ waitFor3D }: { waitFor3D: boolean }) {
  const progress = useProgressValue()
  const [fonts, setFonts] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.fonts.ready.then(() => setFonts(true))
    const t = setTimeout(() => setTimedOut(true), 2500)
    return () => clearTimeout(t)
  }, [])

  const ready = timedOut || (fonts && (!waitFor3D || progress >= 100))
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => setGone(true), 700)
    return () => clearTimeout(t)
  }, [ready])

  if (gone) return null
  const shown = waitFor3D ? Math.round(progress) : fonts ? 100 : 40

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-8 transition-opacity duration-700 md:p-12 ${ready ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <p className="label">Portfolio · 2026</p>
      <div>
        <p className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none">
          Chatush Raj<span className="text-amber">.</span>
        </p>
        <div className="mt-8 h-px w-full max-w-md overflow-hidden bg-line">
          <div className="h-full bg-amber transition-[width] duration-300" style={{ width: `${shown}%` }} />
        </div>
      </div>
      <p className="label tabular-nums">{String(shown).padStart(3, '0')}%</p>
    </div>
  )
}
