# Hajibhai & Sons — Website

Marketing website for **Hajibhai & Sons**, fruit merchants since 1997.
Built with Next.js (App Router) + TypeScript. No external images — all fruit art, the logo and the favicon are hand-made SVGs.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Editing content

All business data lives in **`src/constants/site.ts`**: company details, WhatsApp numbers, partners,
products, gallery, about copy, stats and navigation. Edit that file only.

- To use real photos, put them in `public/` (e.g. `public/gallery/shop.jpg`) and set `image: "/gallery/shop.jpg"`
  on a product or gallery item. Items without an `image` show the SVG illustration.
- Leave `SOCIAL.instagram` / `SOCIAL.facebook` / `COMPANY.address` empty to hide them.
- The first entry in `WHATSAPP_NUMBERS` is the primary WhatsApp contact used across the site.

## Structure

```
src/
  app/            pages: / , /about, /products, /gallery, /contact (+ icon.svg favicon, sitemap, robots)
  components/     Header, Footer, Logo, FruitArt (SVG illustrations), WhatsApp buttons, cards
  constants/      site.ts — all editable content
  lib/            whatsapp.ts — wa.me link helpers
public/logo.svg   full logo (emblem + wordmark)
```
