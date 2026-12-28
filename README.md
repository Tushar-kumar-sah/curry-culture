# The Curry Culture — Ocean City, MD

A responsive, multi-page restaurant website and interactive digital ecosystem demo for **The Curry Culture** (`13707 Coastal Hwy, Ocean City, MD 21842`).

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS v4**
- **React Router v7** (multi-page routes)
- **Framer Motion** (scroll-linked parallax, page sweeps, card & ordering micro-interactions)
- **Recharts** (interactive sales, channel & order-status charts)
- **Lucide React** icons

## Pages & Routes
| Route | Description |
| --- | --- |
| `/` | Full-bleed HD hero slider, spice marquee, circular category carousel, sticky scroll-linked Signature Tasting Showcase, floating plate trio, catering banner, arch-framed guest reviews |
| `/menu` | Interactive menu with category tabs (`?category=...`), dietary filters, search, spice customization, add-ons & instant `Added ✓` feedback |
| `/catering` | Catering packages, interactive guest-count quote estimator & inquiry form |
| `/currybot` | Interactive **CurryBot** AI ordering assistant with one-tap cart adds, hours/Wednesday closure lookup & promo codes |
| `/apps` | Interactive iOS & Android mobile app preview + Selflane POS integration status |
| `/about` | Restaurant story, animated counters & full guest rating breakdown |
| `/gallery` | Filterable masonry photo gallery with lightbox |
| `/contact` | Address, hours, phone, Coastal Hwy map card, table reservations & contact form |
| `/admin` | Full-screen restaurant Admin Dashboard demo (KPIs, charts, live orders console, menu active/sold-out sync, customers, promos, catering, staff & Selflane settings) |

## Live Sync & Demo Promo Codes
- Orders placed in the storefront Cart appear live in `/admin` → **Live Orders**.
- Advancing an order status in `/admin` updates the customer **Live Order Tracker**.
- Toggling a dish sold-out in `/admin` → **Menu Management** immediately disables it on `/menu`.
- Active demo promo codes: `BIRYANI10`, `WEEKEND15`, `WELCOME5`.

## Getting Started
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

> When deploying to static hosting (Vercel, Netlify, etc.), configure an SPA fallback rewrite to `/index.html` so direct refreshes on sub-routes like `/menu` or `/admin` resolve cleanly.
