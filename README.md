# Prerak Pandya — AI/ML Engineer Portfolio

## Project Overview
- **Name**: Prerak Pandya Portfolio (`webapp`)
- **Goal**: A cinematic, futuristic single-page portfolio for an AI/ML engineer with a properly framed video intro reel.
- **Features**: Animated hero with typing effect + glitch title, a **correctly framed 16:9 cinematic intro reel** (with mute/unmute), neural-network loader, custom cursor, scroll reveal animations, skill rings, GitHub-style heatmaps, project showcase, and a contact form.

## What changed in this revision
- **Fixed the video rendering.** The original code crammed a **16:9 landscape cinematic video (1280×720, 10s, with audio)** into a tall ~560×620 **portrait box** with `object-fit: cover`, which cropped off most of the frame.
  - The video now renders as a **full-width 16:9 "intro reel"** (`aspect-ratio: 16/9`) directly under the hero copy — it shows the whole frame with no distortion or crop.
  - A subtle, heavily-blurred/dimmed copy of the same clip is used as an **ambient hero background** for atmosphere (no longer competing with the framed reel).
  - Added a clean **Unmute/Mute control** and a "REC · Intro reel · 16:9" chip overlay.
- The previously-uploaded local copy of the video was **corrupt (11 KB)**; the full 2.27 MB file was re-downloaded from the upload URL into `public/static/intro.mp4`.
- The portfolio (single-file HTML) is now served through a real **Hono + Cloudflare Pages** app so it's deployable.

## Tech Stack
- **Hono** (edge worker for `/api/*`)
- **Vite** + `@hono/vite-build/cloudflare-pages` (build)
- **Cloudflare Pages** (deploy target)
- **Vanilla HTML/CSS/JS** for the front-end (no framework needed — fast, dependency-free)
- Fonts: Space Grotesk, Inter, DM Mono (Google Fonts)

> Note: the "reference" screenshot (React 18 / Vite / Tailwind / Framer Motion) is just the *stack another person used* to build a similar portfolio. This site achieves the same cinematic result with zero-build vanilla front-end, which is lighter and faster. It can be migrated to React later if desired.

## URLs / Functional Entry Points
- **`/`** — the portfolio (static `index.html`)
- **`/static/intro.mp4`** — the cinematic intro video (served as a static asset)
- **`/static/style.css`** — base stylesheet
- **`/api/health`** — JSON health endpoint → `{ "ok": true, "name": "Prerak Pandya Portfolio" }`
- **Sandbox preview**: https://3000-iur6rog851jbg1msko3or-b32ec7bb.sandbox.novita.ai

## Data Architecture
- **Storage services**: none required (fully static front-end + one stateless API route). Room to add Cloudflare D1/KV later for a real contact-form backend.
- **Data flow**: Cloudflare Pages serves all static assets directly; the Hono worker only runs for `/api/*` (configured via `public/_routes.json`).

## User Guide
1. The page loads with a neural-network loader, then the hero appears.
2. The **intro reel** auto-plays muted on loop in a wide 16:9 frame. Click **Unmute** (bottom-right of the reel) to hear the audio.
3. Scroll to explore About, AI Stack, Skills (with tab filters), Projects, Experience, Achievements, and Contact.
4. The contact form's **Send Message** opens a pre-filled email to `pandyaprerak4@gmail.com`.

## Local Development
```bash
cd /home/user/webapp
npm run build                      # build to dist/
pm2 start ecosystem.config.cjs     # serve at http://localhost:3000
curl http://localhost:3000/        # test
```

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Running locally in sandbox (ready to deploy)
- **Deploy**: `npm run build && npx wrangler pages deploy dist --project-name <name>`
- **Last Updated**: 2026-06-01

## Recommended Next Steps
- Add a poster image (`/static/intro-poster.jpg`) for the video's first frame / OG image.
- Wire the contact form to a real backend (Cloudflare D1/KV + an email API) instead of `mailto:`.
- Replace placeholder project repo links with the real GitHub URLs.
- Optionally migrate to the React/Vite/Tailwind/Framer Motion stack if component reuse is needed.
