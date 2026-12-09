import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { person, sections } from '../data/profile'
import { useScene } from '../lib/sceneStore'

export default function Nav() {
  const scene = useScene()
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-line bg-ink/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="font-display text-xl tracking-tight" onClick={() => setOpen(false)}>
          {person.shortName}
          <span className="text-amber">.</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={href(s.id)}
                aria-current={onHome && scene === s.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[0.84rem] transition-colors ${
                  onHome && scene === s.id ? 'text-paper' : 'text-muted hover:text-paper'
                }`}
              >
                {s.label}
                {onHome && scene === s.id && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-amber" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={href('contact')} className="btn btn-ghost hidden h-9 text-[0.84rem] sm:inline-flex">
            Get in touch
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-ink/95 backdrop-blur-xl lg:hidden">
          <ul className="container-x flex flex-col gap-1 pt-8">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={href(s.id)} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl">
                  <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
