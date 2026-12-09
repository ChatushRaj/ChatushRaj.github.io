import { ArrowUpRight } from 'lucide-react'
import { publications, researchInterests } from '../data/profile'
import Section from '../components/Section'
import ConfusionMatrix from '../components/ConfusionMatrix'

export default function Research() {
  return (
    <Section id="research" index="06" eyebrow="Research & publications" title={<>Deep learning for <em className="text-heat">medical imaging</em>.</>}>
      <ol className="space-y-5">
        {publications.map((p) => (
          <li data-reveal key={p.title} className="glass rounded-2xl p-6 md:p-7">
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl text-amber">{p.year}</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <h3 className="mt-4 text-lg font-medium leading-snug md:text-xl">{p.title}</h3>
            <p className="mt-2 text-sm text-muted">
              {p.authors.split('T. C. Raj').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <strong className="font-medium text-paper">T. C. Raj</strong>}
                </span>
              ))}
            </p>
            <p className="mt-1 text-sm text-muted">{p.venue}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {p.topics.map((t) => (
                <span key={t} className="chip text-[0.72rem]">
                  {t}
                </span>
              ))}
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="ml-auto flex items-center gap-1 text-sm text-amber hover:underline">
                  {l.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div data-reveal className="mt-12 grid gap-8 rounded-2xl border border-line p-6 md:grid-cols-[1.2fr_1fr] md:p-7">
        <ConfusionMatrix />
        <div>
          <p className="label">Research interests</p>
          <ul className="mt-4 space-y-3">
            {researchInterests.map((r) => (
              <li key={r} className="flex gap-3 text-paper/85">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-amber" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
