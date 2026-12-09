import { skills } from '../data/profile'
import Section from '../components/Section'

export default function Skills() {
  return (
    <Section id="skills" index="03" eyebrow="Technical skills" title="What I work with.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {skills.map((g, i) => (
          <div data-reveal key={g.group} className="group bg-ink p-6 transition-colors duration-500 hover:bg-ink-2">
            <div className="flex items-baseline justify-between">
              <h3 className="font-medium">{g.group}</h3>
              <span className="label text-faint group-hover:text-amber">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
