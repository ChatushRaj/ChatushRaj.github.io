import { useLayoutEffect, useRef } from 'react'
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react'
import { person, stats } from '../data/profile'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { setScene } from '../lib/sceneStore'
import { force3D } from '../lib/useDeviceProfile'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import HeatField from '../components/HeatField'
import ConfusionMatrix from '../components/ConfusionMatrix'

export default function Hero({ lite, why, characterOnTop }: { lite: boolean; why: string; characterOnTop: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom 55%', onToggle: (s) => s.isActive && setScene('hero') })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => st.kill()
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-hero]', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.25 })
    }, el)
    return () => {
      st.kill()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={ref} id="hero" aria-label="Introduction" className={`relative flex min-h-[100svh] flex-col overflow-hidden pb-12 ${characterOnTop ? 'justify-start pt-16' : 'justify-center pt-24'}`}>
      {/* Ambient heat glow */}
      <div className="pointer-events-none absolute -right-[15%] top-[10%] h-[70vh] w-[70vw] opacity-[0.22] lg:opacity-[0.16]">
        <HeatField />
      </div>

      {/* Phones: the 3D character stands in this space, drawn by the fixed stage behind */}
      {characterOnTop && <div aria-hidden="true" className="h-[44svh] shrink-0" />}

      <div className="container-x relative">
        <div className="lg:pr-[42%]">
          <p data-hero className="label mb-8 flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-amber" />
            </span>
            {person.role}
          </p>

          <h1 data-hero className="font-display text-[clamp(3.4rem,9vw,7.6rem)] leading-[0.92] tracking-[-0.02em]">
            {person.firstName}
            <br />
            <span className="italic text-heat">{person.lastName}</span>
          </h1>

          <p data-hero className="mt-8 max-w-xl text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug text-paper/90">
            {person.tagline}
          </p>
          <p data-hero className="mt-4 max-w-xl leading-relaxed text-muted">
            {person.intro}
          </p>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View projects <ArrowDownRight size={16} />
            </a>
            {person.cv.available && (
              <a href={person.cv.href} download className="btn btn-ghost">
                <Download size={16} /> Download CV
              </a>
            )}
          </div>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <a href={person.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-paper">
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-paper">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
            <a href={`mailto:${person.email}`} className="flex items-center gap-2 hover:text-paper">
              <Mail size={16} /> Email
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} /> {person.location}
            </span>
          </div>
        </div>

        {/* Light devices: a real result in place of the 3D character */}
        {lite && (
          <div data-hero className="glass mt-14 max-w-[17rem] rounded-2xl p-5 lg:absolute lg:right-12 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2">
            <p className="label mb-4">Knee OA grading · test set</p>
            <ConfusionMatrix compact />
            <p className="mt-4 text-sm text-muted">Predicted vs. true grade on 2,000 X-rays.</p>
            {!why.startsWith('3D error') && why !== 'no WebGL' && (
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-xs text-faint">3D is off on this device ({why}).</p>
                <button type="button" onClick={force3D} className="btn btn-ghost h-8 shrink-0 px-3 text-xs">
                  Try 3D
                </button>
              </div>
            )}
            {(why.startsWith('3D error') || why === 'no WebGL') && <p className="mt-4 border-t border-line pt-4 text-xs text-faint">3D is unavailable here ({why}).</p>}
          </div>
        )}
      </div>

      <div className="container-x relative mt-16 lg:mt-24">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4 lg:mr-[42%] xl:mr-[38%]">
          {stats.map((s) => (
            <div data-hero key={s.label} className="bg-ink px-5 py-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl tracking-tight">{s.value}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
