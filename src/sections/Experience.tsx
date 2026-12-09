import { experience } from '../data/profile'
import Section from '../components/Section'

export default function Experience() {
  return (
    <Section id="experience" index="05" eyebrow="Experience" title="Where I have worked.">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((x) => (
          <li data-reveal key={x.role + x.org} className="grid gap-2 py-7 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="label pt-1">{x.period}</p>
            <div>
              <h3 className="text-xl font-medium">{x.role}</h3>
              <p className="mt-1 text-muted">
                {x.org} · {x.place}
              </p>
              <ul className="mt-3 space-y-1 text-[0.95rem] text-paper/80">
                {x.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
