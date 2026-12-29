# SAFAC — St. Francis of Assisi Choir, Buea Town

The official website of the **St. Francis of Assisi Choir (SAFAC)**, a Catholic
music ministry of St. Anthony of Padua Parish, Buea Town, Cameroon.

> United in Faith. Inspired by Music. Called to Serve.

A calm, fast, accessible site that tells the choir’s story, explains membership
and invitations, publishes the Constitution, and gives visitors an honest way to
get in touch — without a server, a database or a paid platform.

**Live:** <https://bebsyanski.github.io/safac-website/>

[![CI](https://github.com/BebsYanski/safac-website/actions/workflows/ci.yml/badge.svg)](https://github.com/BebsYanski/safac-website/actions/workflows/ci.yml)
[![Deploy](https://github.com/BebsYanski/safac-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/BebsYanski/safac-website/actions/workflows/deploy.yml)

**Project status:** live preview with supplied photographs, videos, audio, the
official emblem, linked YouTube/TikTok profiles, a 10th-anniversary YouTube
playlist, the SAFAC Buea Anthem (audio and sheet PDF) and a 166-title music
library integrated. Contact channels,
Facebook/Instagram profiles, form delivery and written media-consent
confirmation are still needed from the choir. See
[`docs/PROGRESS.md`](docs/PROGRESS.md) for the full handover and asset request.

**Still pending from the choir:** email/phone/WhatsApp contact details, a form
endpoint or email-only decision, Facebook and Instagram profile URLs, event
dates (or confirmation there are none), a verified officer list/founding
year/history, and written consent/rights confirmation for the published media.
A vector or higher-resolution emblem is optional. These items are tracked in
[`docs/PROGRESS.md`](docs/PROGRESS.md) §3 and
[`docs/CONTENT.md`](docs/CONTENT.md) §4.

---

## Highlights

- **Ten routes**, one shared layout, client-side navigation and a branded 404.
- **Content grounded in the Constitution**, with every fee, policy and rehearsal
  time traceable to an article.
- **Three inquiry forms** with shared validation and a delivery pipeline that
  never claims a message was sent unless a backend confirmed it.
- **Publishable Constitution**: full PDF plus plain-language summaries of all 22
  articles.
- **Events, a filterable photo gallery and a video gallery** — 22 curated
  SAFAC photos across four categories, keyboard-accessible lightbox, and three
  click-to-play clips with native controls and posters. Events keep honest
  empty states when nothing is announced.
- **Music Library** at `/music`: featured SAFAC Buea Anthem with a 3:07 audio
  recording and two-page sheet PDF; searchable A–Z catalogue of 166 sheet-music
  and songbook PDFs; a 1:47 audio recording (`Seigneur de la Danse`); a
  sheet-music image and a link to the choir’s 10th-anniversary YouTube playlist.
- **Official emblem and social profiles**: the supplied choir emblem is bundled
  in the header, footer, About and 404 pages; YouTube (`@SAFACBueatown`) and
  TikTok (`@safac101`) are linked in the footer and Contact page.
- **Self-hosted assets**: fonts, WebP imagery, MP4 video, MP3 audio and PDFs
  ship with the site; no runtime font, media or image CDN.
- **Accessible by design**: skip link, landmarks, focus management, reduced
  motion, labelled controls and announced status messages.
- **Static and safe**: no secrets, no analytics, no cookies, deployable to any
  static host.

---

## Quick start

Requirements: **Node.js 22.12+** and **npm 10+**.

```bash
git clone https://github.com/BebsYanski/safac-website.git
cd safac-website
npm ci
npm run dev          # http://localhost:5173
```

Optional configuration:

```bash
cp .env.example .env.local
# Fill in only what the choir has confirmed.
```

Production build:

```bash
npm run build        # typecheck + Vite build + 404/sitemap/robots
npm run preview      # http://localhost:4173
```

---

## Scripts

| Command                | What it does                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server                                                                   |
| `npm run build`        | Typecheck, build to `dist/`, generate route shells, `404.html`, `sitemap.xml`, `robots.txt` |
| `npm run preview`      | Serve the production build                                                                  |
| `npm run typecheck`    | TypeScript, strict, no emit                                                                 |
| `npm run lint`         | ESLint, including React Hooks rules                                                         |
| `npm run lint:fix`     | ESLint with automatic fixes                                                                 |
| `npm run format`       | Prettier write                                                                              |
| `npm run format:check` | Prettier verification                                                                       |
| `npm test`             | Vitest unit tests                                                                           |
| `npm run test:watch`   | Vitest watch mode                                                                           |

---

## Project structure

```text
src/
├── assets/images/     # self-hosted WebP photographs + official emblem
├── components/
│   ├── events/        # upcoming events list
│   ├── forms/         # fields, notices, the three inquiry forms
│   ├── gallery/       # filterable gallery + lightbox
│   ├── layout/        # shell, header, footer, scroll, error boundary
│   ├── video/         # click-to-play video gallery
│   └── ui/            # Button, PageHero, SectionHeading, Notice, …
├── content/           # typed content: identity, fees, events, songs, videos, media
├── hooks/             # inquiry form state, document meta, scroll lock
├── lib/               # validation, event dates, submission, song search/formatting
├── pages/             # one component per route
│   ├── styles/index.css # Tailwind 4 theme + base styles
│   ├── App.tsx          # route table
│   └── main.tsx         # fonts, router, root render
public/
├── media/               # self-hosted songs, audio and video (+ poster images)
└── documents/           # published Constitution PDF
```

Content is deliberately separated from presentation: components never contain
fees, dates, names or policy. See `docs/ARCHITECTURE.md` §6.

---

## Configuration

All values are optional and read at build time. Missing values produce visible
placeholders, never invented data.

| Variable                                                                         | Purpose                                                                                       |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`                                                                  | Canonical public URL for canonical links, OG tags and sitemap                                 |
| `VITE_LOGO_URL`                                                                  | Optional emblem override; the supplied emblem is bundled                                      |
| `VITE_FORM_ENDPOINT`                                                             | JSON `POST` endpoint for inquiries                                                            |
| `VITE_CONTACT_EMAIL`                                                             | Email row and `mailto:` fallback                                                              |
| `VITE_CONTACT_PHONE`                                                             | Phone row                                                                                     |
| `VITE_WHATSAPP_NUMBER`                                                           | WhatsApp card and form fallbacks (digits only)                                                |
| `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL`, `VITE_INSTAGRAM_URL`, `VITE_TIKTOK_URL` | Social rows; YouTube (`@SAFACBueatown`) and TikTok (`@safac101`) default to supplied profiles |
| `VITE_MAPS_EMBED_URL`                                                            | Map embed; falls back to a Google Maps search link                                            |

`VITE_*` values are compiled into the public bundle. **Never put secrets there.**

---

## Forms behave honestly

| Configuration          | On submit                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| Endpoint set           | `POST` JSON, 15 s timeout. “Received” only on HTTP 2xx.                                       |
| No endpoint, email set | Opens a `mailto:` draft. UI says nothing has been sent yet.                                   |
| Neither                | Saves up to 25 inquiries in `localStorage` and offers a copy. UI says it was not transmitted. |

A failed endpoint falls through to email or manual mode so the visitor’s text is
never lost. See ADR-0003.

---

## Content accuracy

The **SAFAC Constitution** is the source of truth:

- Published at [`/documents/safac-constitution.pdf`](public/documents/safac-constitution.pdf).
- Summarised at `/constitution`.
- Mapped to site copy in `docs/CONTENT.md` and `docs/SRS.md` §12.3.

Fees, governance and rehearsal claims were corrected against the Constitution
during the rebuild; the changes are listed in `docs/AUDIT.md` §3.

Officer names, the founding year, membership counts and event dates are **not**
published because the choir has not supplied verified values.

### Photographs, emblem and media

The nine AI-generated placeholders from the original design have been removed.
`src/assets/images/` now holds 23 WebP photographs optimised from the media
supplied by the choir (22 gallery photos plus a dedicated hero image) and the
official choir emblem (`safac-emblem.webp`), converted from the supplied JPEG
with the area outside the badge made transparent. The social sharing image is
built from a real choir photograph. The Events page embeds three short clips
from the Christmas uniform launch footage; `/music` features the SAFAC Buea
Anthem (audio and sheet PDF) and publishes 166 deduplicated song/anthem PDFs,
two audio recordings, one sheet-music image and a link to the choir’s
10th-anniversary YouTube playlist. Alt text and captions describe only what is
visible and never identify members. YouTube (`@SAFACBueatown`) and TikTok
(`@safac101`) are linked from the footer and Contact page; no third-party video
is embedded.

Raw uploads are kept outside Git in the gitignored `media-source/` folder; only
the curated, optimised outputs under `src/assets/images/` and `public/media/`
are committed. Private, unrelated or unverified files were excluded — see
`docs/CONTENT.md` §7 for the curation record and the exclusions (including the
Talk with Doctor Wantim Mabel clips). Written consent from identifiable members
and rights confirmation from the choir are still recommended before promotion.
See `NOTICE.md`.

---

## Deployment

The site deploys to GitHub Pages from `main` via
`.github/workflows/deploy.yml`. The base path switches to `/safac-website/`
automatically under GitHub Actions. Each known route gets its own shell copy so deep links return HTTP 200; `dist/404.html` covers unknown paths.

Full instructions, custom domains, other static hosts and troubleshooting:
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## Documentation

| Document                                           | Contents                                                                   |
| -------------------------------------------------- | -------------------------------------------------------------------------- |
| [`docs/PROGRESS.md`](docs/PROGRESS.md)             | What is done, what remains, and every asset/decision needed from the choir |
| [`docs/SRS.md`](docs/SRS.md)                       | Full software requirements specification, traceability and acceptance      |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)     | System design, data flow, component taxonomy, extension guides             |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)   | Colour, type, layout, motion, components, voice                            |
| [`docs/AUDIT.md`](docs/AUDIT.md)                   | What the Magic Patterns export contained and what changed                  |
| [`docs/CONTENT.md`](docs/CONTENT.md)               | Content sources, editorial rules, placeholder register                     |
| [`docs/media-manifest.md`](docs/media-manifest.md) | Published media outputs mapped to supplied sources and exclusions          |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)         | Hosting, configuration, form backends, release checklist                   |
| [`docs/TESTING.md`](docs/TESTING.md)               | Automated tests (28) and manual QA scripts (MT-01–MT-16)                   |
| [`docs/SECURITY.md`](docs/SECURITY.md)             | Threat model, disclosure, hardening                                        |
| [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md)     | Workflow, standards, review checklist                                      |
| [`docs/adr/`](docs/adr/)                           | Architecture Decision Records 0001–0009                                    |

---

## Tech stack

React 18 · TypeScript 5.9 (strict) · Vite 8 · React Router 6 · Tailwind CSS 4 ·
Lucide icons · Fontsource · Vitest · ESLint 9 · Prettier · GitHub Actions.

No server, database, CMS, analytics, cookies or third-party runtime scripts.

---

## Contributing

Read [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md). In short: keep facts sourced,
run lint/typecheck/test/build, and do not invent data.

Security reports: follow [`docs/SECURITY.md`](docs/SECURITY.md), not a public
issue.

---

## Licence

- **Source code:** MIT — see [`LICENSE`](LICENSE).
- **SAFAC name, Constitution, emblem, organisational content, supplied
  photographs, videos, audio and song files:** all rights reserved by SAFAC
  and the respective creators/rights holders — see [`NOTICE.md`](NOTICE.md).
- **Fonts:** SIL Open Font License 1.1, via Fontsource.

---

Maintained for the St. Francis of Assisi Choir, Buea Town.
_I will use my voice to praise the Lord._
