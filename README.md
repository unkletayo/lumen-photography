# LUMEN

A multi-page website for **LUMEN**, an editorial and analog photography collective. Built with React, TypeScript, Vite, React Router, and GSAP.

Live site: [https://lumen-photography-theta.vercel.app](https://lumen-photography-theta.vercel.app)

---

## Stack

- **React 19** + **TypeScript**
- **Vite 6** for dev server and production bundling
- **React Router DOM 7** for client-side routing
- **GSAP + ScrollTrigger** for scroll-linked parallax, reveal choreography, SVG stroke-draw accents, and route transition curtains
- **Plain CSS** with custom properties (`src/styles/tokens.css`, `src/styles/global.css`) — no CSS framework overhead

---

## Pages & Routes

| Route | File | What's on it |
| :--- | :--- | :--- |
| `/` | `src/pages/home-page.tsx` | Full-viewport hero with ember canvas, vertical rotating manifesto stage, 5-cell bento grid, keynote video showcase, creative directors split, exhibitions list + studio directory modal, collective accordion, and workshops callout. |
| `/manifesto` | `src/pages/manifesto-page.tsx` | Full manifesto hero, 4-card photography strip, vision & mission pillars, principles band, archive bento grid, and expandable studio FAQ. |
| `/directors` | `src/pages/directors-page.tsx` | Profiles for Creative Directors David & Maya Alvarez and collector edition / fellowship cards with copy-to-clipboard reference codes. |
| `/exhibitions` | `src/pages/exhibitions-page.tsx` | Interactive monthly calendar with clickable exhibition/lab dates + weekly studio lab schedule. |
| `/workshops` | `src/pages/workshops-page.tsx` | 4 curriculum tracks (`35mm`, `Portrait Lighting`, `Darkroom`, `Monograph`) and a cohort application form. |
| `/collective` | `src/pages/collective-page.tsx` | Print Clubs, Darkroom Labs, Cohorts, Production Crews, and 6 studio discipline cards. |

---

## Project Structure

```text
├── public/
│   └── images/                  # Static photography assets
├── src/
│   ├── assets/
│   │   └── icons.tsx            # Brand logo, partner badge, arrows, scribble oval SVG
│   ├── components/
│   │   └── layout/
│   │       ├── navbar.tsx       # Fixed scroll-aware header + fullscreen menu drawer
│   │       ├── footer.tsx       # Site footer with studio address & links
│   │       └── page-transition.tsx  # GSAP curtain wipe between routes
│   ├── data/
│   │   └── site-data.ts         # Navigation items, manifesto slides, exhibitions, studios, collectives
│   ├── hooks/
│   │   └── use-scroll-reveal.ts # Reusable GSAP ScrollTrigger reveal + scribble hook
│   ├── pages/                   # Route-level page components + shared subpages.css
│   ├── sections/                # Modular homepage sections (hero, manifesto, bento-grid, etc.)
│   ├── styles/
│   │   ├── tokens.css           # Colors, fluid type scale, spacing variables
│   │   └── global.css           # Base reset, typography helpers, buttons, scribble SVG styles
│   ├── app.tsx                  # Router and layout wrapper
│   └── main.tsx                 # App entry point
├── index.html                   # Google Fonts (Playfair Display, Manrope, Geist Mono) + favicon
├── vercel.json                  # SPA rewrite rules for client-side routes
└── package.json
```

---

## Design Tokens

Defined in `src/styles/tokens.css`:

- **Yellow Accent**: `#ffc634`
- **Black**: `#000000`
- **White**: `#ffffff`
- **Charcoal (light surface text)**: `#242424`
- **Fonts**: `Playfair Display` (display serif), `Manrope` (body sans), `Geist Mono` (eyebrows & metadata)

---

## Running Locally

Requires Node.js 18+.

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev

# Typecheck and build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

The project is configured for Vercel as a static Vite SPA. `vercel.json` rewrites all paths to `/index.html` so refreshing or linking directly to subpages like `/manifesto` or `/workshops` works without 404s.

```bash
# Deploy to production via Vercel CLI
npx vercel --prod --yes --scope unkletayos-projects
```
