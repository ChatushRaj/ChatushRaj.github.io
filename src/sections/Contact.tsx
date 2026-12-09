import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { person } from '../data/profile'
import Section from '../components/Section'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'

type Fields = { name: string; email: string; subject: string; message: string; website: string }
type Errors = Partial<Record<keyof Fields, string>>
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 20) e.message = 'A few more words, please (at least 20 characters).'
  if (f.message.length > 4000) e.message = 'Please keep it under 4,000 characters.'
  return e
}

export default function Contact() {
  const [f, setF] = useState<Fields>({ name: '', email: '', subject: '', message: '', website: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [serverMsg, setServerMsg] = useState('')

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    const v = validate(f)
    setErrors(v)
    if (Object.keys(v).length) return
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.error ?? 'Something went wrong.')
      setState('sent')
      setF({ name: '', email: '', subject: '', message: '', website: '' })
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : 'Something went wrong.')
      setState('error')
    }
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-xs text-[#e26d5a]">
        {errors[k]}
      </p>
    ) : null

  return (
    <Section id="contact" index="09" eyebrow="Contact" title={<>Let’s build something that <em className="text-heat">works</em>.</>}>
      <p data-reveal className="max-w-lg leading-relaxed text-muted">
        {person.availability}. I am happy to talk about research assistant positions, student jobs and projects in medical imaging or computer vision.
      </p>

      <div className="mt-10 grid gap-10 xl:grid-cols-[1fr_15rem]">
        <form data-reveal onSubmit={submit} noValidate className="glass space-y-4 rounded-2xl p-6 md:p-7" aria-describedby="form-status">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label mb-2 block">Name</label>
              <input id="name" className="field" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
              {err('name')}
            </div>
            <div>
              <label htmlFor="email" className="label mb-2 block">Email</label>
              <input id="email" type="email" className="field" autoComplete="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
              {err('email')}
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="label mb-2 block">Subject <span className="normal-case tracking-normal text-faint">(optional)</span></label>
            <input id="subject" className="field" value={f.subject} onChange={set('subject')} maxLength={150} />
          </div>
          <div>
            <label htmlFor="message" className="label mb-2 block">Message</label>
            <textarea id="message" rows={5} className="field resize-y" value={f.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
            {err('message')}
          </div>
          {/* Honeypot: hidden from people, bots fill it in */}
          <div aria-hidden="true" className="absolute left-[-9999px]">
            <label htmlFor="website">Website</label>
            <input id="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
              {state === 'sending' ? <Loader2 size={16} className="animate-spin" /> : state === 'sent' ? <Check size={16} /> : <Send size={16} />}
              {state === 'sending' ? 'Sending…' : state === 'sent' ? 'Sent' : 'Send message'}
            </button>
            <p id="form-status" role="status" aria-live="polite" className="text-sm">
              {state === 'sent' && <span className="text-amber">Thanks — I will reply soon.</span>}
              {state === 'error' && (
                <span className="text-[#e26d5a]">
                  {serverMsg} You can also email me directly.
                </span>
              )}
            </p>
          </div>
        </form>

        <ul data-reveal className="space-y-4 text-sm">
          <li>
            <a href={`mailto:${person.email}`} className="flex items-center gap-3 text-paper hover:text-amber">
              <Mail size={16} /> {person.email}
            </a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-amber">
              <LinkedInIcon className="size-4" /> LinkedIn <ArrowUpRight size={14} />
            </a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-amber">
              <GitHubIcon className="size-4" /> GitHub <ArrowUpRight size={14} />
            </a>
          </li>
          <li className="flex items-center gap-3 text-muted">
            <MapPin size={16} /> {person.location}
          </li>
        </ul>
      </div>
    </Section>
  )
}
