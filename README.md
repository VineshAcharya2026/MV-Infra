# MV Infrastructure Solutions Website

A full multi-page corporate website for **MV Infrastructure Solutions Pvt Ltd**, replicating the layout and animations of [cswaterproof.com](https://cswaterproof.com/) with MV brand identity.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion (scroll animations, parallax)
- Swiper (portfolio carousel)
- Lenis (smooth scroll)
- react-countup (animated statistics)

## Getting Started

```bash
cd mv-infra-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with all sections |
| `/about-us` | Company story, founder desk, timeline |
| `/portfolio` | All projects |
| `/portfolio/completed` | Completed projects |
| `/portfolio/ongoing` | Ongoing projects |
| `/services` | Service details |
| `/clientele` | Client logos |
| `/authorized-applicators` | Partner applicators |
| `/clientele-testimonials` | Client testimonials |
| `/appreciation` | Awards |
| `/gallery` | Photo gallery with lightbox |
| `/policy` | Privacy & terms |
| `/contact-us` | Contact form & map |

## Brand Colors

| Token | Hex |
|---|---|
| Structural Navy | `#061D3D` |
| Engineering Blue | `#0A4DA2` |
| Protection Gold | `#D6A514` |
| Graphite | `#202733` |
| Architectural Silver | `#A7AAAD` |

## Updating Content

All editable content lives in `src/data/`:

- `company.ts` — tagline, about copy, contact info, stats, timeline
- `services.ts` — service cards
- `projects.ts` — portfolio items
- `team.ts` — leadership, testimonials, applicators
- `faq.ts` — FAQ, clientele names, gallery images, awards
- `navigation.ts` — menu structure

Replace placeholder leadership names, stats, project titles, and contact details in these files without modifying components.

## Assets

- Logo: `public/logo/mv-infrastructure-logo.jpeg`
- Add project/service images to `public/images/` or update URLs in data files

## Deployment

Deploy to Vercel or Netlify:

```bash
npm run build
```

No backend required. Contact form shows a success message locally; connect Formspree or similar for production email delivery.
