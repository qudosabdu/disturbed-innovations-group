# Disturbed Innovations Group (DIG) — Website Source Code

**Disturbed Innovations Group (DIG)** website, built with **Next.js 15**, **React 19**, **Tailwind CSS 4**, **GSAP** and **Framer Motion**.

Disturbed Innovations Group (also known as Disturbed Media Group) is an experiential marketing agency that creates bold brand moments across retail, live events, public spaces, music, sampling activations and bespoke brand experiences, using **HyperGram** 3D holographic displays and **HyperTouch** interactive technology.

🌐 Live site: [disturbedinnovationsgroup.com](https://www.disturbedinnovationsgroup.com)
👨‍💻 Developed by: [Abdul Qudoos](https://abdulqudoos.dev) · [GitHub @qudosabdu](https://github.com/qudosabdu)

---

## Pages

| Route | Page |
|---|---|
| `/` | Home: video hero, featured projects, brand grid, key benefits |
| `/hypergram` | HyperGram: 3D holographic display advertising |
| `/hypertouch` | HyperTouch: interactive touch brand experiences |
| `/creative-studio` | Creative Studio: 8K 3D, CGI, anamorphic and motion content |
| `/projects` | Case studies: WWE Money In The Bank, UEFA Women's Euros, Bahamas Tourism Board |
| `/about` | About Disturbed Innovations Group |
| `/contact` | Contact: London and Dubai offices |

## Features

- Next.js App Router with per-page SEO metadata, Open Graph and Twitter cards
- JSON-LD structured data (Organization, WebSite, CreativeWork, BreadcrumbList)
- Auto-generated `sitemap.xml`, `robots.txt`, web manifest and social share images
- GSAP and Framer Motion scroll animations, video hero and project carousels
- shadcn/ui (Radix) components, Tailwind CSS 4
- Optional private mode (`NEXT_PUBLIC_PRIVATE_MODE=true`) that hides the site and blocks indexing

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Framer Motion · Radix UI / shadcn/ui · Embla Carousel · Lucide icons

## Getting started

```bash
bun install      # or: npm install
bun run dev      # or: npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build && npm run start   # production build
```

## Project structure

```
src/
  app/          # routes, layouts, sitemap, robots, OG images
  components/   # page sections and UI components
  lib/          # SEO config, animation helpers, assets
public/assets/  # videos
```

---

**Keywords:** Disturbed Innovations Group, DIG, Disturbed Media Group, experiential marketing agency, brand activations, 3D holographic display, hologram advertising, HyperGram, HyperTouch, Next.js website.
