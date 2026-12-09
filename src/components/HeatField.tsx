import { useEffect, useRef } from 'react'
import { heat } from './ConfusionMatrix'

/**
 * A slowly drifting "attention map": a few Gaussian blobs rendered at low resolution
 * and scaled up. The site's background motif, and the stand-in for 3D on light devices.
 */
export default function HeatField({ className = '', intensity = 1 }: { className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = 72,
      H = 48
    canvas.width = W
    canvas.height = H
    const img = ctx.createImageData(W, H)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const blobs = Array.from({ length: 5 }, (_, i) => ({
      x: 0.25 + 0.5 * Math.random(),
      y: 0.25 + 0.5 * Math.random(),
      r: 0.12 + 0.12 * Math.random(),
      s: 0.15 + 0.2 * Math.random(),
      p: i * 1.7,
    }))
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)

    const draw = (time: number) => {
      const t = time / 1000
      for (let py = 0; py < H; py++) {
        for (let px = 0; px < W; px++) {
          const u = px / W,
            v = py / H
          let val = 0
          for (const b of blobs) {
            const bx = b.x + 0.12 * Math.sin(t * b.s + b.p)
            const by = b.y + 0.1 * Math.cos(t * b.s * 0.8 + b.p)
            const d2 = ((u - bx) * 1.5) ** 2 + (v - by) ** 2
            val += Math.exp(-d2 / (2 * b.r * b.r))
          }
          const c = heat(Math.min(1, (val / 2.2) * intensity))
          const m = c.match(/\d+/g)!.map(Number)
          const k = (py * W + px) * 4
          img.data[k] = m[0]
          img.data[k + 1] = m[1]
          img.data[k + 2] = m[2]
          img.data[k + 3] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    const loop = (time: number) => {
      if (visible) draw(time)
      raf = requestAnimationFrame(loop)
    }
    if (reduced) draw(4000)
    else raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [intensity])

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full [image-rendering:auto] blur-2xl ${className}`} />
}
