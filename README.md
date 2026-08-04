# Zesttee — website rebuild

A rebuild of zesttee.com's men's sexual health experience: home page, category page and
product detail page, in an Apple-inspired white, typography-led design system.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Routes

| Page     | Path                                                |
| -------- | --------------------------------------------------- |
| Home     | `/` and `/sg/sexual-health`                         |
| Category | `/sg/sexual-health/ed` (also `pe`, `testosterone`, `prostate`, `size`) |
| Product  | `/sg/sexual-health/zesttee-ultra-performance-pack` (and every other product slug) |

Categories and products share one URL depth, mirroring the live site, so
`/sg/sexual-health/:slug` resolves the slug against both collections.

## Stack

- **React 18 + Vite + TypeScript**
- **Tailwind CSS** — design tokens in `tailwind.config.js`, component classes in `src/index.css`
- **Framer Motion** — scroll reveals, mega-menu, gallery and page transitions
- **React Router**

## Design system

| Token          | Value                                                    |
| -------------- | -------------------------------------------------------- |
| Canvas         | `#FFFFFF`                                                 |
| Section alt    | `#F5F6F8`                                                 |
| Ink            | `#0A0A0A` (secondary `#4A4A4E` / `#6E6E73` / `#86868B`)   |
| Zest yellow    | `#FBC302`                                                 |
| Hairline       | `#E5E5E7`                                                 |
| Easing         | `cubic-bezier(0.16, 1, 0.3, 1)`                           |

Yellow is deliberately rationed — primary CTAs, active states, one accent underline and a
single full-bleed band per page. Everything else earns attention through whitespace and
type scale. All motion respects `prefers-reduced-motion`.

## Content

Product names, imagery and pricing come from the Zesttee Men's Sexual Health Catalog.
Marketing copy has been rewritten; product facts have not.

Two prescription items (Spedra, Levitra) carry no price in the source catalogue, so they
display "Price at consult" rather than an invented figure — which also matches how
prescription pricing actually works on a doctor-led service.

## Assets

`public/products/` holds product photography extracted from the brand catalogue at source
resolution, cropped to isolated shots on white.

## Deployment

Static SPA. `vercel.json` and `public/_redirects` are included so nested routes fall back
to `index.html` on Vercel and Netlify respectively.
