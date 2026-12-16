# Variant G — The Botanical Maison (`variants/g-maison`)

> Architectural, business-first showcase for **Imagination Unbounded** (Neha). Built without reusing any prior variant's aesthetic (A–F) and without shipping scraped Instagram media or raw social feeds.

## Visual System
- **Palette:** Mineral Canvas (`#F7F7F4`), Surface Fog (`#ECEEE9`), Deep Forest (`#11221C`), Moss Slate (`#4D5E57`), Hairline (`#D7DCD5`), Cobalt Pigment (`#23476B`), Malachite (`#1B6B50`).
- **Typography (self-hosted `next/font/local` — zero external font pulls):** `Yrsa` (display) + `Ubuntu Sans` (UI/body) + `Ubuntu Sans Mono` (specs/pricing/edition codes).
- **Layout:** Crisp 1px architectural grids, split hero, zero tilted plates, zero watercolor blobs, zero dark/gold chapter motifs.

## Commercial Architecture
- **Flagship Showcase First:** Separates Flagship Orders (Kohbar & Botanical Wedding Suite, Heirloom Painted Glass Vessels, Collector Coastal Study) from secondary studio works (Resin Keepsake Cases, Botanical Henna, Studio Studies).
- **Real Conversion Flows:** Slide-over `InquiryDrawer` + `/commissions` configurator + `/workshops` seat/waitlist reservation + `/collaborations` B2B partnership brief, all submitting to `POST /api/inquiries` (Postgres `studio_inquiries` with local `.data/inquiries.json` fallback).
- **Global INR / USD Switcher:** Instant pricing toggle for Indian and international collectors.
- **Original Studio Assets:** 8 generated studio photographs in `public/studio/` created specifically for this variant using the research themes solely as domain reference.
