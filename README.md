# adarshbhardwaj.space

Personal portfolio for **Adarsh Bhardwaj** — fullstack + AI engineer, marketer
and video creator. Built with Next.js 16 (App Router), React 19, Tailwind CSS
v4, Radix UI and Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |

## Routes

| Route | Description |
| --- | --- |
| `/` | Home — hero, selected systems, principles, lifecycle, stats, FAQ and contact CTA |
| `/work` | Searchable grid of all twelve systems |
| `/work/[slug]` | Project detail page for each system |
| `/experience` | Roles at octuedit, Bodhx.ai and MCPfy.ai, plus founding Yetsy Studio, NutriScan AI and Paisa |
| `/stack` | Toolkit, grouped by layer |
| `/writing` | Engineering notes and project write-ups |
| `/playbook` | How I build — grounding, safety, inspection and shipping |
| `/contact` | Contact form (opens your mail app) and links |
| `/legal/privacy` | Privacy notes |
| `/legal/terms` | Terms of use |
| `/legal/trust` | Colophon |

Old marketing routes (`/templates`, `/pricing`, `/customers`, `/blog`, `/docs`,
`/platform/:slug`, `/inspector`, `/sdk`, `/vibe`) redirect to their portfolio
equivalents in `next.config.ts`.

## Project layout

```
src/
  app/               App Router routes
  components/site/   Page sections — navbar, hero, lifecycle, stats, faq, footer …
  components/ui/     Primitives — button, accordion, switch, badge, card …
  lib/               Site config, content model, project data, stack groups (site.ts, content.ts, platform.ts, products.ts, plans.ts)
```

## Content

All copy is data-driven:

- `src/lib/site.ts` — name, URL, tagline, social links and email.
- `src/lib/content.ts` — navigation, home sections, FAQ, stats, footer and the work grid.
- `src/lib/platform.ts` — detail pages for the eight selected projects, including Yetsy Studio.
- `src/lib/products.ts` — detail pages for the four open-source/remaining projects.
- `src/lib/projects.ts` — combines both into the twelve-system project list.
- `src/lib/plans.ts` — the four stack groups and toolkit rows.
