import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/profile'
import Section from '../components/Section'

export default function Certifications() {
  const list = certifications.filter((c) => !c.pending)
  return (
    <Section id="certifications" index="07" eyebrow={`Certifications · ${list.length}`} title="Courses and credentials.">
      <ul className="grid gap-3 sm:grid-cols-2">
        {list.map((c) => (
          <li data-reveal key={c.title} className="group flex gap-4 rounded-xl border border-line bg-ink-2 p-4 transition-colors hover:border-line-strong">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line text-amber">
              <Award size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[0.95rem] font-medium leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {c.issuer} · {c.date}
              </p>
              {c.credentialUrl && (
                <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-amber hover:underline">
                  View credential <ExternalLink size={12} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
