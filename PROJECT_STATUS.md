# Project status

_Last updated: 9 Dec 2026_

## Done

- Fresh rebuild on the `redesign` branch (old single-file site removed; still in git history).
- All sections: Hero, About, Education, Skills, Projects (+ detail pages), Experience, Research & publications, Certifications, Achievements, Contact.
- Centralised content in `src/data/profile.ts` — only verified facts.
- Scroll-driven background video (frame sequence): one clip per section, cross-fades between sections, desktop and phone frame sets, coarse-first loading. Clips live: hero, about, research, contact (Veo 3.1 Lite, 720p, made in Google Flow from Chatush's photos; Flow's visible watermark kept). Education, skills and projects reuse the nearest clip until their own are made. (The earlier 3D robot was removed.)
- Phones get a portrait crop of the same clips; see-through tiles over the video.
- Loader, custom cursor (fine pointers only), scroll reveals, tilt cards, SEO meta, JSON-LD, sitemap, robots, security headers.
- Contact form with client + server validation, honeypot, rate limit, Resend delivery (Vercel function).
- Self-hosted fonts (no Google Fonts requests — GDPR-friendly).

## Waiting on Chatush

| Item | Needed | Effect until then |
|---|---|---|
| CV PDF | `public/cv/Chatush_Raj_Thotamsetty_CV.pdf`, then `person.cv.available = true` | Download CV button hidden |
| VisionAid AI | Repo link or code, screenshots | Project hidden (`pending: true`) |
| Certificates 12 and 13 | Titles, issuers, dates; credential links/images for all 13 | 11 verified certificates shown |
| More background clips | education, skills, projects (10 Flow credits each; 50 free per day) | Those sections reuse nearby clips |
| Contact form | Resend account → env vars on Vercel | Form says “not configured yet” |
| Vercel project | Import the repo on vercel.com | Not deployed yet |
| Volunteer role in Experience | Confirm it should stay | Shown |

## Next

1. Convert the Veo clips with `scripts/make-frames.sh`, check framing on desktop and phone, tune `src/frames/config.ts`.
3. Merge `redesign` → `main`, turn off GitHub Pages (or redirect to the Vercel URL).
4. Optional: prerender HTML for better SEO, Open Graph image, custom domain.

## Known limits

- The rate limiter is per serverless instance (fine for a portfolio).
