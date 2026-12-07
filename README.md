# Olea Studio — Quiet design for bold brands

> **Concept Notice:** Olea Studio is a fictional/concept independent design studio showcase built to demonstrate craft-focused editorial web design, motion, and production-hardened Next.js architecture.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **UI & Motion:** React 19, Motion (`motion/react`), Lenis smooth scrolling
- **Typography:** `next/font/google` (`Fraunces` & `DM Sans`, `display: "swap"`)
- **Images:** `next/image` with responsive `sizes` and strict `remotePatterns`

## Features

- Editorial landing page with portfolio showcase, services, process, studio story, features, and interactive journal modal
- Validated contact brief & newsletter forms backed by `/api/contact`
- Complete Next.js App Router SEO setup (`metadataBase`, Open Graph, Twitter cards, dynamic `opengraph-image`, `icon`, `apple-icon`, `manifest.ts`, `robots.ts`, `sitemap.ts`, and JSON-LD structured data)
- `NEXT_PUBLIC_ALLOW_INDEXING` switch to toggle search engine indexing

## Project Structure

```text
olea-studio/
├── app/
│   ├── api/contact/route.ts   # Hardened contact & newsletter API handler
│   ├── apple-icon.tsx         # 180x180 Apple touch icon
│   ├── globals.css            # Global styles and design tokens
│   ├── icon.svg               # Vector favicon
│   ├── icon.tsx               # 32x32 PNG favicon
│   ├── layout.tsx             # Root layout, fonts, metadata, JSON-LD
│   ├── manifest.ts            # Web app manifest
│   ├── opengraph-image.tsx    # 1200x630 dynamic Open Graph image
│   ├── page.tsx               # Home page
│   ├── robots.ts              # Robots directives (respects ALLOW_INDEXING)
│   └── sitemap.ts             # XML sitemap (respects ALLOW_INDEXING)
├── components/                # Section & UI components
├── data/                      # Service & journal article data
├── lib/
│   ├── data.ts                # Content and Unsplash image slots
│   └── site.ts                # Single source of truth for site URL & SEO config
├── public/                    # Static assets
├── .env.example               # Environment variable template (placeholders only)
└── next.config.mjs            # Security headers & image remotePatterns
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and configure your values:

   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

## Environment Variables

| Variable | Scope | Default / Example | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | `https://olea-studio.example.com` | Canonical site URL used for `metadataBase`, `sitemap.xml`, `robots.txt`, and JSON-LD. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Public | `true` | Set to `"false"` to disable search engine indexing (`robots` disallow/noindex and empty sitemap). |
| `LEADS_WEBHOOK_URL` | Server-only | `https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec` | Optional Google Apps Script Web App URL for forwarding contact and newsletter submissions. |

## Security

- **Secrets Policy:** Never commit `.env`, `.env.local`, `.env.*.local`, `.env.production`, or real webhook URLs/API keys to the repository. Only non-secret configuration may use the `NEXT_PUBLIC_` prefix; server secrets such as `LEADS_WEBHOOK_URL` are read exclusively on the server.
- **HTTP Security Headers** (configured in `next.config.mjs` for all routes, with `poweredByHeader: false`):
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `Content-Security-Policy-Report-Only` (scoped to `'self'`, `images.unsplash.com`, `unsplash.com`, and `frame-ancestors 'none'`)
- **API Hardening (`/api/contact`):** Enforces same-origin `POST` checks, 16 KB payload limit, per-IP rate limiting (`429`), honeypot filtering, strict type/length validation, control-character stripping, and generic error responses.

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket (verify `.env.local` is not tracked).
2. Import the project in Vercel and set the root directory to `olea-studio`.
3. Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING`, and `LEADS_WEBHOOK_URL` in Vercel **Project Settings → Environment Variables**.
4. Deploy.

## Image Credits

Photography is loaded via `next/image` from [Unsplash](https://unsplash.com/) (`images.unsplash.com`), configured in `lib/data.ts`.

## License

MIT License.

---

Designed & Developed by [Whatisthecode](https://whatisthecode.vercel.app/)
