# Chatush Raj — Portfolio

Personal portfolio of Chatush Raj Thotamsetty: an interactive, scroll-driven site with a 3D character that changes activity section by section.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · GSAP + ScrollTrigger · Three.js via React Three Fiber + Drei · Lucide icons · Vercel (hosting + serverless contact form).

## Run locally

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Add `?3d=on` or `?3d=off` to the URL to force the 3D stage on or off while testing.

## Where things live

| What | File |
|---|---|
| **All personal content** (bio, education, skills, projects, publications, certificates, achievements, links) | `src/data/profile.ts` |
| Page sections | `src/sections/*.tsx` |
| Project detail pages (`/projects/<slug>`) | `src/pages/ProjectPage.tsx` |
| Colours, fonts, spacing | `src/styles/index.css` (`@theme` block) |
| 3D character: model file, clip names, per-section poses, camera | `src/three/characterConfig.ts` |
| 3D props (desk, monitors, books, cards…) | `src/three/Props.tsx` |
| When to use 3D vs. the light version | `src/lib/useDeviceProfile.ts` |
| Contact form backend | `api/contact.ts` |
| Demo videos, model, CV | `public/videos`, `public/models`, `public/cv` |

UI components only read from `profile.ts`, so content edits never touch layout code. Items with `pending: true` are kept in the file but hidden on the site.

## Common updates

- **Add a project:** add an entry to `projects` in `profile.ts` (give it a unique `slug`). Add its URL to `public/sitemap.xml`.
- **Add a certificate / publication / achievement:** add an entry to the matching array in `profile.ts`.
- **Add the CV:** put the PDF at `public/cv/Chatush_Raj_Thotamsetty_CV.pdf` and set `person.cv.available` to `true`.
- **Change the accent colour:** edit `--color-amber` in `src/styles/index.css`.

## The 3D character

The site currently uses a **placeholder** model (“RobotExpressive” by Tomás Laulhé / Quaternius, CC0). To swap in the real digital twin:

1. Create the avatar (e.g. Avaturn) and export a rigged GLB.
2. Download the needed animations from Mixamo (idle, sitting/typing, reading, thinking, presenting, walking, celebrating, waving) for that rig.
3. Merge model + clips into one GLB, compress (Draco/Meshopt, KTX2 textures), target < 8 MB, and save as `public/models/character.glb`.
4. In `src/three/characterConfig.ts`, set `url`, and map each action in `clips` to the clip names in the new file. Head-follow, blinking (ARKit `eyeBlink*` blendshapes) and breathing switch on automatically when the model has the matching bones/blendshapes.

Phones and tablets get the 3D character too, as a backdrop behind the content. Weak devices, data-saver mode and **reduced-motion** users never download the 3D bundle; they get a static version with the same content.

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
