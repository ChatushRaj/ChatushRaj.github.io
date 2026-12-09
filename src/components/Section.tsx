import { useLayoutEffect, useRef, type ReactNode } from 'react'
import type { SceneId } from '../data/profile'
import { ScrollTrigger } from '../lib/gsap'
import { setScene } from '../lib/sceneStore'
import { useReveal } from './useReveal'

interface Props {
  id: SceneId
  index?: string
  eyebrow?: string
  title?: ReactNode
  children: ReactNode
  className?: string
  /** Content column leaves room on the right for the 3D stage on desktop. */
  withStage?: boolean
}

export default function Section({ id, index, eyebrow, title, children, className = '', withStage = true }: Props) {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && setScene(id),
    })
    return () => st.kill()
  }, [id])

  return (
    <section id={id} ref={ref} aria-labelledby={title ? `${id}-title` : undefined} className={`relative py-24 md:py-32 ${className}`}>
      <div className="container-x">
        <div className={withStage ? 'lg:pr-[42%]' : ''}>
          {(eyebrow || title) && (
            <header className="mb-12 md:mb-16">
              {eyebrow && (
                <p data-reveal className="label mb-5 flex items-center gap-3">
                  {index && <span className="text-amber">{index}</span>}
                  <span className="h-px w-8 bg-line-strong" />
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2 id={`${id}-title`} data-reveal className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.01em]">
                  {title}
                </h2>
              )}
            </header>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
