# Changelog

## 2026-12-09 — v1.1.0

- 3D character now also runs on phones and tablets: it stands above the name in the hero, then stays as a dimmed backdrop behind the content. Lighter settings there (no shadow maps, lower resolution). Reduced-motion, data-saver and weak devices still get the light version.

## 2026-12-09 — v1.0.1

- Knee OA accuracy updated to 80.40% (3-way TTA), matching the weights now released in the OA_Detection repo.
- Asset paths are relative to the base URL, so the site also runs from a sub-path; added a preview build mode (`VITE_PREVIEW=1`).

## 2026-12-09 — v1.0.0 (branch `redesign`)

- Removed the previous hand-written single-page site.
- New React + TypeScript + Vite + Tailwind site with GSAP scroll storytelling and a React Three Fiber 3D stage.
- Placeholder 3D character (RobotExpressive, CC0) with per-section scenes; light mode for mobile, low-power and reduced-motion visitors.
- Sections: Hero, About, Education, Skills, Projects with detail pages, Experience, Research & publications, Certifications (11), Achievements, Contact.
- Contact form backed by a Vercel function and Resend.
- Content centralised in `src/data/profile.ts`; added `README.md`, `PROJECT_STATUS.md`, `vercel.json`, sitemap and robots.
