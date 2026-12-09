import { useEffect, useRef } from 'react'
import { getScene, subscribeScene, useScene } from '../lib/sceneStore'
import { setProgressValue } from '../lib/progress'
import { desktopFocusX, sceneClip, sceneOrder, sceneVisibility, type Manifest } from './config'
import type { SceneId } from '../data/profile'

const BASE = import.meta.env.BASE_URL
/** Load coarse frames first so scrubbing works early, then fill in. */
const PASSES = [8, 4, 2, 1]
const CONCURRENCY = 6

interface Props {
  manifest: Manifest
  compact: boolean
  light: boolean
  reducedMotion: boolean
}

/**
 * Full-screen background that plays a video as still frames, driven by scroll.
 * Each section has its own clip; scrolling through a section moves through its
 * frames, and switching sections cross-fades between clips.
 */
export default function FrameStage({ manifest, compact, light, reducedMotion }: Props) {
  const scene = useScene()
  const canvases = [useRef<HTMLCanvasElement>(null), useRef<HTMLCanvasElement>(null)]
  const set = compact ? 'm' : 'd'

  useEffect(() => {
    const clips = manifest.clips
    const available = (c: string) => !!clips[c]
    const cache = new Map<string, (HTMLImageElement | null)[]>()
    const queue: { clip: string; i: number }[] = []
    const queued = new Set<string>()
    let inFlight = 0
    let disposed = false

    const url = (clip: string, i: number) => `${BASE}frames/${clip}/${set}/${String(i + 1).padStart(4, '0')}.webp?v=${manifest.version}`
    const frames = (clip: string) => {
      let f = cache.get(clip)
      if (!f) cache.set(clip, (f = new Array(clips[clip].count).fill(null)))
      return f
    }

    /** One continuous video for the whole page, when it exists. */
    const story = available('story')

    /** Clip for a scene, falling back to the nearest section above that has one. */
    const clipFor = (s: SceneId): string | null => {
      if (story) return 'story'
      for (let k = sceneOrder.indexOf(s); k >= 0; k--) {
        const c = sceneClip[sceneOrder[k]]
        if (available(c)) return c
      }
      return Object.keys(clips)[0] ?? null
    }

    // ── Loading ──────────────────────────────────────────────────
    const enqueue = (clip: string, front: boolean) => {
      const n = clips[clip].count
      const items: { clip: string; i: number }[] = []
      const passes = light ? PASSES.slice(0, 3) : PASSES
      for (const step of passes)
        for (let i = 0; i < n; i += step) {
          const key = `${clip}:${i}`
          if (!queued.has(key)) {
            queued.add(key)
            items.push({ clip, i })
          }
        }
      if (front) {
        // Also move this clip's frames that are already waiting to the front of the line.
        const mine = queue.filter((q) => q.clip === clip)
        const rest = queue.filter((q) => q.clip !== clip)
        queue.length = 0
        queue.push(...items, ...mine, ...rest)
      } else queue.push(...items)
      pump()
    }

    const opening = story ? 'story' : available('hero') ? 'hero' : null
    const heroTotal = opening ? Math.ceil(clips[opening].count / PASSES[0]) : 0
    let heroCoarse = 0

    const pump = () => {
      while (!disposed && inFlight < CONCURRENCY && queue.length) {
        const { clip, i } = queue.shift()!
        const img = new Image()
        img.decoding = 'async'
        inFlight++
        img.onload = () => {
          inFlight--
          frames(clip)[i] = img
          if (clip === opening && i % PASSES[0] === 0 && heroTotal) setProgressValue((++heroCoarse / heroTotal) * 100)
          schedule()
          pump()
        }
        img.onerror = () => {
          inFlight--
          pump()
        }
        img.src = url(clip, i)
      }
    }

    // ── Drawing ──────────────────────────────────────────────────
    let front = 0
    let shownClip: string | null = null
    let wanted: string | null = null
    const drawn: (string | null)[] = [null, null]

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 1.25)
      for (const r of canvases) {
        const c = r.current
        if (!c) continue
        c.width = Math.round(innerWidth * dpr)
        c.height = Math.round(innerHeight * dpr)
      }
      drawn[0] = drawn[1] = null
    }

    const nearest = (clip: string, target: number) => {
      const f = frames(clip)
      for (let d = 0; d < f.length; d++) {
        if (f[target - d]) return target - d
        if (f[target + d]) return target + d
      }
      return -1
    }

    const progressIn = (s: SceneId) => {
      const el = document.getElementById(s)
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const p = s === 'hero' ? -r.top / (r.height * 0.9) : (innerHeight * 0.5 - r.top) / r.height
      return Math.min(1, Math.max(0, p))
    }

    const paint = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const W = canvas.width,
        H = canvas.height
      ctx.fillStyle = '#0a0b0d'
      ctx.fillRect(0, 0, W, H)
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      const dw = img.naturalWidth * s,
        dh = img.naturalHeight * s
      const dx = compact ? (W - dw) / 2 : W * desktopFocusX - dw / 2
      ctx.drawImage(img, dx, (H - dh) / 2, dw, dh)
    }

    const render = () => {
      raf = 0
      const s = getScene()
      const clip = clipFor(s)
      if (!clip) return
      if (clip !== wanted) {
        // New section: load its clip first, and the next section's after it.
        wanted = clip
        enqueue(clip, true)
        const next = sceneOrder[sceneOrder.indexOf(s) + 1]
        if (next) {
          const nc = clipFor(next)
          if (nc && nc !== clip) enqueue(nc, false)
        }
      }
      const n = clips[clip].count
      // The continuous video follows the whole page; per-section clips follow their own section.
      const p = clip === 'story' ? Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))) : progressIn(s)
      const target = reducedMotion ? (clip === 'story' ? Math.round(p * (n - 1)) : Math.floor(n / 2)) : Math.round(p * (n - 1))
      const idx = nearest(clip, target)
      if (idx < 0) return // nothing of this clip has arrived yet; keep showing the last one

      if (clip !== shownClip) {
        // Cross-fade: draw the new clip on the hidden canvas, then swap.
        if (shownClip !== null) front = 1 - front
        shownClip = clip
      }
      const key = `${clip}:${idx}`
      const c = canvases[front].current
      if (c && drawn[front] !== key) {
        paint(c, frames(clip)[idx]!)
        drawn[front] = key
      }
      canvases.forEach((r, k) => r.current && (r.current.style.opacity = k === front ? '1' : '0'))
    }

    let raf = 0
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }

    size()
    if (opening) enqueue(opening, false)
    if (!heroTotal) setProgressValue(100)

    const onResize = () => {
      size()
      schedule()
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
    const unsub = subscribeScene(schedule)
    schedule()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
      unsub()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manifest, set, light, reducedMotion, compact])

  const visibility =
    scene === 'hero' ? sceneVisibility.hero : scene === 'contact' ? sceneVisibility.contact : compact ? sceneVisibility.other.compact : sceneVisibility.other.desktop

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: visibility }}>
        {canvases.map((r, k) => (
          <canvas key={k} ref={r} className="absolute inset-0 size-full opacity-0 transition-opacity duration-500" />
        ))}
      </div>
      {/* Keep text readable: fade from the left on wide screens, from the bottom on phones */}
      {!compact && <div className="absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-ink via-ink/75 to-transparent" />}
      {compact && <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-ink via-ink/60 to-transparent" />}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/80 to-transparent" />
    </div>
  )
}
