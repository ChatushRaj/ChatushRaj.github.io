import { useEffect, useRef } from 'react'

/** A soft ring that trails the pointer and grows over links. Fine pointers only. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ring.current
    if (!fine || reduced || !el) return
    let x = innerWidth / 2,
      y = innerHeight / 2,
      tx = x,
      ty = y,
      raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const t = e.target as HTMLElement
      el.dataset.hover = t.closest('a,button,[role="button"],input,textarea,select') ? '1' : '0'
      el.style.opacity = '1'
    }
    const leave = () => (el.style.opacity = '0')
    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] size-8 rounded-full border border-amber/60 opacity-0 mix-blend-difference transition-[width,height,opacity,background-color] duration-300 data-[hover='1']:size-14 data-[hover='1']:bg-amber/10"
    />
  )
}
