import { about } from '../data/profile'
import Section from '../components/Section'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={about.heading}>
      <div className="space-y-5 text-[1.05rem] leading-relaxed text-paper/85">
        {about.paragraphs.map((p, i) => (
          <p data-reveal key={i}>
            {p}
          </p>
        ))}
      </div>
      <ul data-reveal className="mt-10 flex flex-wrap gap-2" aria-label="Interests">
        {about.interests.map((x) => (
          <li key={x} className="chip">
            {x}
          </li>
        ))}
      </ul>
      <dl className="mt-12 grid gap-3 sm:grid-cols-2">
        {about.facts.map((f) => (
          <div data-reveal key={f.label} className="tile rounded-2xl p-5">
            <dt className="label">{f.label}</dt>
            <dd className="mt-2 text-paper/90">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
