import { achievements } from '../data/profile'
import Section from '../components/Section'

export default function Achievements() {
  return (
    <Section id="achievements" index="08" eyebrow="Achievements" title="Recognition.">
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {achievements.map((a) => (
          <li data-reveal key={a.title} className="bg-ink p-6">
            <p className="label text-amber">{a.year}</p>
            <h3 className="mt-3 font-display text-2xl leading-tight">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{a.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
