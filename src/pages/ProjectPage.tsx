import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/profile'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const live = projects.filter((p) => !p.pending)
  const i = live.findIndex((p) => p.slug === slug)
  const p = live[i]

  useEffect(() => {
    window.scrollTo(0, 0)
    if (p) document.title = `${p.title} · Chatush Raj`
  }, [p])

  if (!p) return <NotFound />
  const next = live[(i + 1) % live.length]

  return (
    <main id="main" className="relative z-10 pt-28 pb-24">
      <article className="container-x max-w-4xl">
        <Link to="/#projects" className="label inline-flex items-center gap-2 hover:text-paper">
          <ArrowLeft size={14} /> All projects
        </Link>
        <p className="label mt-12 text-amber">{p.kicker}</p>
        <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85">{p.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
              {l.label} <ArrowUpRight size={16} />
            </a>
          ))}
        </div>

        {p.metrics.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {p.metrics.map((m) => (
              <div key={m.label} className="bg-ink p-6">
                <dd className="font-display text-4xl text-amber">{m.value}</dd>
                <dt className="mt-1 text-sm text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {p.video && (
          <figure className="mt-14 overflow-hidden rounded-2xl border border-line">
            <video src={p.video.src} poster={p.video.poster} controls preload="none" playsInline className="w-full" aria-label={`${p.title} demo video`} />
          </figure>
        )}

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <section>
            <h2 className="label">Problem</h2>
            <p className="mt-4 leading-relaxed text-paper/85">{p.problem}</p>
          </section>
          <section>
            <h2 className="label">Solution</h2>
            <p className="mt-4 leading-relaxed text-paper/85">{p.solution}</p>
          </section>
        </div>

        <section className="mt-14">
          <h2 className="label">Highlights</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-4 py-4 text-paper/85">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-amber" />
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="label">Built with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <Link to={`/projects/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-10">
          <div>
            <p className="label">Next project</p>
            <p className="mt-2 font-display text-3xl md:text-4xl">{next.title}</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-amber group-hover:text-amber">
            <ArrowRight size={18} />
          </span>
        </Link>
      </article>
    </main>
  )
}
