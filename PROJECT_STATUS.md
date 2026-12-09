# Project status

_Last updated: 9 Dec 2026_

## Done

- Fresh rebuild on the `redesign` branch (old single-file site removed; still in git history).
- All sections: Hero, About, Education, Skills, Projects (+ detail pages), Experience, Research & publications, Certifications, Achievements, Contact.
- Centralised content in `src/data/profile.ts` — only verified facts.
- 3D stage with a **placeholder** character: one model, cross-faded clips per section, scene props (desk/laptop/coffee, books/grad cap, monitors, orbiting project cards, research board with the real confusion matrix, walking path, badges), camera moves, pointer-follow on hero and contact.
- 3D on phones and tablets too (character above the name, then a dimmed backdrop). Light mode only for reduced motion, data saver, no WebGL and weak devices — the 3D bundle (~270 kB gzip) is never downloaded there.
- Loader, custom cursor (fine pointers only), scroll reveals, tilt cards, SEO meta, JSON-LD, sitemap, robots, security headers.
- Contact form with client + server validation, honeypot, rate limit, Resend delivery (Vercel function).
- Self-hosted fonts (no Google Fonts requests — GDPR-friendly).

## Waiting on Chatush

| Item | Needed | Effect until then |
|---|---|---|
| CV PDF | `public/cv/Chatush_Raj_Thotamsetty_CV.pdf`, then `person.cv.available = true` | Download CV button hidden |
| VisionAid AI | Repo link or code, screenshots | Project hidden (`pending: true`) |
| Certificates 12 and 13 | Titles, issuers, dates; credential links/images for all 13 | 11 verified certificates shown |
| Real digital twin | Avaturn avatar + Mixamo clips (see README) | Placeholder robot |
| Contact form | Resend account → env vars on Vercel | Form says “not configured yet” |
| Vercel project | Import the repo on vercel.com | Not deployed yet |
| Volunteer role in Experience | Confirm it should stay | Shown |

## Next

1. Swap in the digital twin; tune `characterConfig.ts` poses and per-scene props.
2. Pre-render short loops of the twin for the mobile version.
3. Merge `redesign` → `main`, turn off GitHub Pages (or redirect to the Vercel URL).
4. Optional: prerender HTML for better SEO, Open Graph image, custom domain.

## Known limits

- The rate limiter is per serverless instance (fine for a portfolio).
- Placeholder robot's “Sitting” clip is a stand-in; desk scenes will look right once a Mixamo sitting/typing clip is used.
