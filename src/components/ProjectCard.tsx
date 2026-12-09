import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/profile'

/** Card that tilts toward the pointer and links to the project's own page. */
export default function ProjectCard({ p, index, large = false }: { p: Project; index: number; large?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <Link
      ref={ref}
      to={`/projects/${p.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-reveal
      className="group relative block overflow-hidden rounded-2xl border border-line bg-ink-2 p-6 transition-[transform,border-color] duration-500 ease-out [transform:perspective(900px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))] hover:border-line-strong md:p-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(242,182,109,.09), transparent 60%)' }}
      />
      {large && p.video && (
        <div className="relative -mx-6 -mt-6 mb-6 aspect-[16/9] overflow-hidden border-b border-line md:-mx-7 md:-mt-7">
          <img src={p.video.poster} alt="" loading="lazy" className="size-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100" />
        </div>
      )}
      <div className="relative flex items-start justify-between gap-4">
        <p className="label">{p.kicker}</p>
        <span className="label text-faint">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className={`relative mt-4 font-display leading-tight ${large ? 'text-4xl' : 'text-3xl'}`}>{p.title}</h3>
      <p className="relative mt-3 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
      {p.metrics.length > 0 && (
        <dl className="relative mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {p.metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <dd className="font-display text-2xl text-amber">{m.value}</dd>
              <dt className="text-xs text-muted">{m.label}</dt>
            </div>
          ))}
        </dl>
      )}
      <div className="relative mt-6 flex items-end justify-between gap-4">
        <ul className="flex flex-wrap gap-1.5">
          {p.tech.slice(0, 5).map((t) => (
            <li key={t} className="chip text-[0.72rem]">
              {t}
            </li>
          ))}
        </ul>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-amber group-hover:text-amber">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  )
}
