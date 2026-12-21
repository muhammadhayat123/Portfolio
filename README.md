# Muhammad: Software Engineer Portfolio

A personal portfolio for **Muhammad**, Software Engineer, Full-Stack Developer and AI Engineer based in Karachi, Pakistan.

It is built with **Next.js 16 (App Router, Cache Components)**, **React 19**, **TypeScript**, **Tailwind CSS 4** and **Framer Motion**, in a dark/light glassmorphism design.

## Features

- **Sections:** Hero, About, Skills, Projects (with category filters), Experience timeline, Education, Achievements & Certifications, GitHub Activity, Contact and Footer.
- **Live GitHub data:** pulled from the GitHub REST API on the server and cached with `"use cache"` + `cacheLife("hours")`. No token is ever sent to the browser.
- **Working contact form:** validated with zod on both client and server, sent through [Resend](https://resend.com). It has a honeypot and per-IP rate limiting. If the email service isn't configured, the form says so; it never pretends a message was sent.
- **Animations:** text reveal, a floating 3D-tilt portrait, an ambient gradient background, cursor glow, staggered scroll reveals, a scroll-linked timeline and animated filter pills. All of them respect `prefers-reduced-motion`.
- **SEO:** metadata, Open Graph and Twitter cards, a generated OG image, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, and an SVG favicon plus Apple icon.
- **Accessibility:** skip link, semantic landmarks, ARIA states on the nav, filters and form, visible focus rings and `aria-live` form status.

## Project structure

```
src/
  app/
    api/contact/route.ts   # Contact form → Resend
    layout.tsx             # Fonts, metadata, theme script, JSON-LD
    page.tsx               # Composes all sections
    globals.css            # Design tokens + glass utilities
    opengraph-image.tsx    # Generated social image
    apple-icon.tsx, icon.svg, robots.ts, sitemap.ts
  components/
    animations/            # Reveal/Stagger, background, cursor glow, MotionConfig
    layout/                # Navbar, ThemeToggle, Footer
    sections/              # One file per page section
    ui/                    # SectionHeading, brand icons
  data/                    # personal, experience, education, skills, projects
  lib/                     # github.ts (cached API), contact-schema.ts, utils.ts
  types/
public/
  images/                  # Profile photo + project screenshots
  resume/                  # Downloadable resume PDF
```

All content lives in `src/data/*`. To edit text, projects or skills, change those files; no component changes are needed.

## Getting started

Requirements: Node.js 20.9+ (tested on Node 24).

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Scripts:

| Command          | What it does                  |
| ---------------- | ----------------------------- |
| `npm run dev`    | Start the dev server          |
| `npm run build`  | Production build              |
| `npm start`      | Serve the production build    |
| `npm run lint`   | ESLint                        |
| `npx tsc --noEmit` | Type-check                  |

## Environment variables

| Variable               | Required | Purpose |
| ---------------------- | -------- | ------- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical URL for metadata, sitemap and OG tags |
| `RESEND_API_KEY`       | For contact form | Resend API key |
| `CONTACT_TO_EMAIL`     | For contact form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL`   | Recommended | Sender on a Resend-verified domain |
| `GITHUB_TOKEN`         | Optional | Raises rate limits and enables the contribution heatmap |

### Setting up email (Resend)

1. Create a free account at [resend.com](https://resend.com) and generate an API key.
2. To send to any inbox, verify a domain under **Domains** and set `CONTACT_FROM_EMAIL` to an address on it, for example `Portfolio <hello@yourdomain.com>`.
3. Without a verified domain, keep `onboarding@resend.dev` as the sender. Resend then only delivers to the email address that owns the Resend account, so sign up with the inbox you put in `CONTACT_TO_EMAIL`.

### GitHub token (optional)

Create a **fine-grained personal access token** with *Public repositories (read-only)* access and no extra permissions. It is used only on the server.

## Deploying to Vercel

1. Push this folder to a **new** GitHub repository. Your existing `Portfolio` repo and Vercel project stay untouched.
2. On Vercel, choose **Add New → Project** and import the repository. The Next.js framework is detected automatically.
3. Under **Environment Variables**, add the variables listed above. Set `NEXT_PUBLIC_SITE_URL` to the final production URL.
4. Deploy. If you add a custom domain later, update `NEXT_PUBLIC_SITE_URL` and redeploy.

The home page is prerendered and revalidates in the background, so the GitHub stats stay fresh without slowing page loads.

## Updating content

- **Profile photo:** replace `public/images/profile-cutout.png` (transparent PNG) and `public/images/profile.png`.
- **Resume:** replace `public/resume/Muhammad-Software-Engineer-Resume.pdf`, keeping the same filename.
- **Projects:** edit `src/data/projects.ts`. Screenshots go in `public/images/projects/`. Projects without an `image` get a generated cover.
- **Skills:** each skill in `src/data/skills.ts` has an evidence tier (`production`, `projects` or `familiar`) instead of a made-up percentage.
