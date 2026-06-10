# Global Travel Planner 🌍

A rich interactive single-page web app for planning trips worldwide. Built with Vite + vanilla JavaScript — no framework.

## Features

- **🗺️ Trip Planner** — Add destinations (cities worldwide), dates, and notes. Visual abstract world map with animated pins showing your route.
- **💰 Budget Estimator** — Estimate daily costs per destination (low/medium/high) in 20 major currencies with simulated exchange rates.
- **🕐 Timezone Overlay** — Live clocks showing current time across all your destinations with relative time difference indicators.
- **🎒 Packing Checklist** — Climate-based essentials list (tropical, temperate, cold, arid) with persistent check tracking.
- **📅 Trip Timeline** — Visual chronological timeline of your journey with destination cards.

## Tech Stack

- [Vite](https://vitejs.dev/) — Build tool
- Vanilla JavaScript (ES modules)
- CSS Custom Properties — Full theming system
- localStorage — Persistent data storage

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview  # preview the build
```

## i18n & RTL

| Language | Code | Direction |
|----------|------|-----------|
| English | `en` | LTR |
| Spanish | `es` | LTR |
| French | `fr` | LTR |
| Arabic | `ar` | **RTL** |
| Japanese | `ja` | LTR |
| Chinese | `zh` | LTR |
| Indonesian | `id` | LTR |
| German | `de` | LTR |

Switch languages anytime via the header dropdown — all UI text updates instantly.

## Theme

Toggle between **light** and **dark** mode using the sun/moon button in the header. Theme preference is persisted.

## Currency Support

20 currencies with simulated exchange rates:

USD, EUR, GBP, JPY, CNY, AUD, CAD, CHF, INR, BRL, KRW, SGD, MXN, TRY, NOK, NZD, THB, AED, SAR, ZAR

## Data Storage

All trip data is stored in your browser's `localStorage`. Nothing is sent to any server.

## Mobile-First

Responsive from 320px to 1280px+ with touch-friendly 44px minimum targets and `clamp()` typography.

## Project Structure

```
├── index.html       # HTML shell
├── styles.css       # All styles (custom properties, themes, RTL)
├── app.js           # App logic (i18n, state, sections, map, clock)
├── package.json     # Vite dev dependency
├── meta.json        # Project metadata
└── README.md        # This file
```

## License

MIT

---

Built by [nerct.dev](https://nerct.dev)

**Live app:** https://nerct.dev/global-travel-planner/
**More unique apps:** https://nerct.dev
