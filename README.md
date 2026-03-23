# Lumière Aesthetics V2

> The science of becoming yourself.

Awwwards-level multi-page aesthetics clinic site. Built with Next.js 14, Three.js, GSAP, Lenis.

---

## What's inside

- **/** — Home with letter-scatter loader, Three.js cosmetic bottle + particles, treatment index with full-screen hover images
- **/treatments** — Horizontal scroll panels, before/after sliders
- **/about** — Editorial portrait reveal, timeline, founding story
- **/journal** — Asymmetric editorial article layout  
- **/contact** — Minimal form, dark map
- **AI Chat** — Lumière Concierge powered by Claude Haiku (bottom right on all pages)

---

## Deploy

### 1. Install & run locally
```bash
npm install
npm run dev
```

### 2. Push to GitHub
```bash
git init
git add .
git commit -m "init: Lumière V2"
git remote add origin https://github.com/YOURNAME/lumiere-v2.git
git push -u origin main
```

### 3. Deploy to Vercel
- Go to vercel.com → New Project → Import repo
- Add environment variable: `ANTHROPIC_API_KEY` = your key from console.anthropic.com
- Deploy

---

## Tech stack

- Next.js 14 App Router
- Three.js (local — zero external 3D URLs)
- GSAP + ScrollTrigger
- Lenis smooth scroll
- Tailwind CSS
- react-compare-slider
- Anthropic Claude Haiku (AI chat)

---

## Brand tokens

| Token | Value |
|---|---|
| `--void` | `#080808` |
| `--off-white` | `#F5F0EB` |
| `--charcoal` | `#1C1C1E` |
| `--rose-gold` | `#C9956C` |
