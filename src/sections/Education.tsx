import { GraduationCap } from 'lucide-react'
import { education } from '../data/profile'
import Section from '../components/Section'

export default function Education() {
  return (
    <Section id="education" index="02" eyebrow="Education" title={<>From SRM to <em className="text-heat">TU Darmstadt</em>.</>}>
      <ol className="relative space-y-6 border-l border-line pl-8">
        {education.map((e) => (
          <li data-reveal key={e.degree} className="relative">
            <span className="absolute -left-[2.55rem] top-1 grid size-6 place-items-center rounded-full border border-line-strong bg-ink">
              <GraduationCap size={12} className="text-amber" />
            </span>
            <p className="label">{e.period}</p>
            <h3 className="mt-2 text-xl font-medium">{e.degree}</h3>
            <p className="mt-1 text-muted">
              {e.school} · {e.place}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-paper/80">
              {e.notes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-amber" />
                  {n}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
