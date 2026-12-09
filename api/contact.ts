/**
 * POST /api/contact — Vercel serverless function.
 *
 * Validates the message on the server, drops obvious spam, rate-limits by IP
 * and sends an email through Resend. The API key lives only in Vercel's
 * environment variables (RESEND_API_KEY), never in the browser bundle.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
// Best-effort limiter: per warm instance only. Good enough for a portfolio;
// swap for Upstash/Vercel KV if spam ever becomes a problem.
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const body = (typeof req.body === 'string' ? safeJson(req.body) : req.body) ?? {}
  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const subject = String(body.subject ?? '').trim().slice(0, 150)
  const message = String(body.message ?? '').trim()
  const website = String(body.website ?? '')

  // Honeypot filled in: pretend success so bots learn nothing.
  if (website) return res.status(200).json({ ok: true })

  if (name.length < 2 || name.length > 100) return res.status(400).json({ error: 'Please enter your name.' })
  if (!EMAIL_RE.test(email) || email.length > 200) return res.status(400).json({ error: 'Please enter a valid email address.' })
  if (message.length < 20 || message.length > 4000) return res.status(400).json({ error: 'Message must be 20–4,000 characters.' })

  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many messages. Please try again later.' })

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
  if (!key || !to) {
    console.error('contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not set')
    return res.status(503).json({ error: 'The contact form is not configured yet.' })
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio: ${subject || `message from ${name}`}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${esc(name)} &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
      }),
    })
    if (!r.ok) {
      console.error('contact: Resend responded', r.status, await r.text())
      return res.status(502).json({ error: 'The message could not be sent.' })
    }
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('contact: send failed', e)
    return res.status(502).json({ error: 'The message could not be sent.' })
  }
}

function safeJson(s: string) {
  try {
    return JSON.parse(s)
  } catch {
    return null
  }
}
