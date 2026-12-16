# Imagination Unbounded — Botanical Atelier Website

One-stroke floral gouache showcase, flagship bespoke commissions, city workshops & retreats, and brand collaborations for **Neha (`@imagination_unbounded`)**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3007`.

## Deployment

- **GitHub Pages:** Automatically built and deployed via `.github/workflows/deploy.yml` on push to `main`.
- **Node / Vercel / Docker:** Standard `npm run build && npm run start` enables the `POST /api/inquiries` endpoint (Postgres via `DATABASE_URL`, with automatic local JSON fallback).
