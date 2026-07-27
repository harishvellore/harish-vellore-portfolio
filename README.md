# Harish Vellore — Portfolio

Next.js 14 + TypeScript portfolio, styled after the light, editorial layout of
timothyingram.com, built from the real content on harishvellore.myportfolio.com
and behance.net/HarishVellore.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling (light/white theme only, per design brief)
- **Framer Motion** for scroll-reveal and UI transitions
- **GSAP + ScrollTrigger** for the hero text stagger animation
- **Lenis** for buttery smooth scrolling
- **lucide-react** for icons

## Getting started

This project was built without running `npm install` locally (the build
sandbox it was authored in has no package registry access), so do this once
on your own machine:

```bash
cd harish-vellore-portfolio   # or wherever you placed this folder
npm install
npm run dev                   # http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # lint check
```

## Deploying to Vercel

This is a stock Next.js App Router project, so it deploys to Vercel with no
extra config — just import the repo (or run `vercel`) and it will detect the
Next.js framework automatically.

## Structure

```
app/
  layout.tsx          root layout, fonts, Navbar/Footer/SmoothScroll
  page.tsx             home page (Hero, About, Case Studies, Expertise, Process, CTA)
  about/page.tsx        background / bio page
  approach/page.tsx     full process / methodology page
  work/[slug]/page.tsx  dynamic case study detail pages
components/            all UI building blocks
lib/
  projects.ts           case study data — EDIT THIS to change project content
  site.ts               name, bio, stats, expertise, process copy — EDIT THIS for your voice
public/images/work/     placeholder cover images — see README in that folder
```

## Content notes — please read

- **Case studies**: titles, clients, and categories were pulled from your live
  myportfolio.com site and Behance profile. Most of the myportfolio project
  pages (Chase MYHome, AT&T Upgrade Sales, AT&T Support, My AT&T) are
  password-protected, and Behance is a JS-rendered app I couldn't fully read,
  so the challenge/solution/outcome narrative for each case study was drafted
  from the real project facts I *could* access (title, client, category, any
  linked prototype) — not copied from protected pages. Please review and edit
  `lib/projects.ts` before publishing, especially the `impact` field, which is
  left as an honest placeholder rather than an invented metric.
- **Images**: every case study cover is currently a generated placeholder SVG.
  Swap in real screenshots per the instructions in `public/images/work/README.md`.
- **Contact email**: defaults to the email on this account. Update `lib/site.ts`
  if you'd rather use a different public-facing address.
- **PSA-1 / DTA-1**: kept as NDA/confidential entries since your original site
  only exposed a title and a prototype link for these — expand them if you're
  able to share more.
