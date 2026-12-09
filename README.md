# Chatush Raj — Portfolio

Personal portfolio of Chatush Raj Thotamsetty: a scroll-driven site with a cinematic video of Chatush behind the content that changes scene section by section.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · GSAP + ScrollTrigger · canvas frame-sequence player · Lucide icons · Vercel (hosting + serverless contact form).

## Run locally

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Where things live

| What | File |
|---|---|
| **All personal content** (bio, education, skills, projects, publications, certificates, achievements, links) | `src/data/profile.ts` |
| Page sections | `src/sections/*.tsx` |
| Project detail pages (`/projects/<slug>`) | `src/pages/ProjectPage.tsx` |
| Colours, fonts, spacing | `src/styles/index.css` (`@theme` block) |
| Background video: which clip plays behind which section, brightness, framing | `src/frames/config.ts` |
| Scroll-driven frame player | `src/frames/FrameStage.tsx` |
| Video → frames converter | `scripts/make-frames.sh` |
| Contact form backend | `api/contact.ts` |
| Demo videos, background frames, CV | `public/videos`, `public/frames`, `public/cv` |

UI components only read from `profile.ts`, so content edits never touch layout code. Items with `pending: true` are kept in the file but hidden on the site.

## Common updates

- **Add a project:** add an entry to `projects` in `profile.ts` (give it a unique `slug`). Add its URL to `public/sitemap.xml`.
- **Add a certificate / publication / achievement:** add an entry to the matching array in `profile.ts`.
- **Add the CV:** put the PDF at `public/cv/Chatush_Raj_Thotamsetty_CV.pdf` and set `person.cv.available` to `true`.
- **Change the accent colour:** edit `--color-amber` in `src/styles/index.css`.

## The background video

The character behind the page is a set of short AI-generated clips (made with Google Veo from Chatush's photo), shown as still frames that advance as you scroll — the same technique as a scroll-scrubbed video, but smooth in both directions.

**One continuous video (current setup)**

Put `hero.mp4`, `about.mp4`, `research.mp4`, `contact.mp4` and the transitions `t1.mp4`, `t2.mp4`, `t3.mp4` in a folder and run `scripts/make-story.sh <folder>`. Each transition is a Veo clip made from the last frame of the clip before it and the first frame of the clip after it, so the joins have no cut. Missing transitions are replaced by short dissolves.

**Or: one clip per section**

1. Put the clips in one folder, named after the section: `hero.mp4`, `about.mp4`, `education.mp4`, `skills.mp4`, `projects.mp4`, `research.mp4`, `contact.mp4` (any subset works).
2. Run `scripts/make-frames.sh <folder>` (needs ffmpeg). It writes `public/frames/<clip>/d` (desktop, 16:9, 1280 px) and `/m` (phones, 9:16 centre crop, 540 px) as WebP, plus `public/frames/manifest.json`.
3. Commit `public/frames`. Tweak `FPS=10 scripts/make-frames.sh …` for lighter clips.

Sections without their own clip use the nearest clip above them (mapping in `src/frames/config.ts`). Frames load coarse-first, so scrubbing works before a clip has fully arrived; the next section's clip is fetched in the background. Data-saver and low-memory devices load half the frames; reduced-motion visitors see one still per section. Without `manifest.json` the site simply shows no video.

## Contact form

`api/contact.ts` runs as a Vercel serverless function: server-side validation, honeypot spam trap, per-IP rate limit, and email delivery through [Resend](https://resend.com). Set these in **Vercel → Project → Settings → Environment Variables** (never in the code, never with a `VITE_` prefix):

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | the inbox that receives messages |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` until you verify your own domain in Resend |

Until these are set, the form shows “not configured yet” and visitors can still use the email link.

## Deploy (Vercel)

1. vercel.com/new → import `ChatushRaj/chatushraj.github.io`.
2. Framework preset: **Vite** (build `npm run build`, output `dist`) — detected automatically.
3. Add the environment variables above, then deploy. Every push to `main` deploys to production; every other branch gets a preview URL.

`vercel.json` handles SPA routing, security headers and asset caching.

## Licence

All rights reserved — see `LICENSE`.
