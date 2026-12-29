# Progress and Handover

**Project:** SAFAC website — St. Francis of Assisi Choir, Buea Town  
**Status:** Live preview · media-rich · content-complete · **not yet contact-complete**  
**Last updated:** 29 December 2026  
**Repository:** <https://github.com/BebsYanski/safac-website>  
**Live site:** <https://bebsyanski.github.io/safac-website/>  
**Latest feature commit:** `883de30` — choir anthem audio and two-page sheet PDF integrated (29 Dec 2026, see §2.15)  
**Deployment:** GitHub Pages; CI and deploy workflows passed for `883de30`; live site verified 29 Dec 2026

This document records exactly what has been built, what has been verified, what
remains, and what the choir must supply — pictures, video, audio, documents,
text and decisions — before the site can be promoted as the official public
presence of SAFAC.

---

## 1. Status at a glance

| Area                                          | Status                                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Design and engineering                        | Complete                                                                                                    |
| All public pages and routes                   | Complete — ten routes including Music Library                                                               |
| Constitution publication and summaries        | Complete                                                                                                    |
| Documentation (SRS, architecture, ADRs, etc.) | Complete                                                                                                    |
| Automated tests and CI                        | Complete                                                                                                    |
| GitHub Pages deployment                       | Complete and verified                                                                                       |
| Contact channels (email, phone, WhatsApp)     | **Waiting for the choir**                                                                                   |
| Form delivery endpoint                        | **Waiting for the choir**                                                                                   |
| Official emblem / logo                        | **Supplied and integrated** — transparent WebP emblem; optional `VITE_LOGO_URL` override                    |
| Social profiles                               | **YouTube and TikTok linked** (`@SAFACBueatown`, `@safac101`); **waiting** for Facebook and Instagram       |
| 10th-anniversary playlist                     | **Supplied and linked** from Music Library — external YouTube link only; no embed                           |
| Official photographs                          | **Supplied and integrated** — 23 WebP files (22 gallery photos + hero); consent confirmation recommended    |
| Event dates                                   | **Waiting for the choir** — events list is intentionally empty                                              |
| Officer names / founding year / history       | **Waiting for the choir** — intentionally omitted                                                           |
| Choir anthem                                  | **Supplied and integrated** — `We See God's love in All we Do` (3:07 MP3 + two-page PDF); featured on Music |
| Video, audio and sheet music                  | **Supplied and integrated** — 3 clips, 2 recordings (incl. anthem), 1 sheet image, 166 PDFs                 |
| Media consent and rights confirmation         | **Recommended before promotion** — pending choir confirmation (see §2.13)                                   |
| French translation                            | Not in v1 — could be added later                                                                            |
| Custom domain                                 | Not configured — `github.io` URL currently                                                                  |

---

## 2. What has been done

### 2.1 Audit and clean-up

- Audited the original Magic Patterns export: hashed screen folders, separate
  HTML entry points, `.canvas` files and `__mp-*` preview shims.
- Removed the prototype scaffolding and rebuilt the site as one React
  application.
- Downloaded and converted all nine design images to WebP in
  `src/assets/images/` (these AI-generated placeholders were later removed).
- Read the full SAFAC Constitution PDF, extracted its text, and checked every
  factual claim on the site against it.
- **29 December 2026 media pass:** moved all raw uploads (~1 GB) out of `public/`
  into the gitignored `media-source/`; optimised 23 supplied photos to WebP;
  extracted, trimmed and encoded three clips with WebP posters; published the
  supplied audio recording and sheet-music image; deduplicated and curated 165
  song PDFs; removed all AI placeholders and illustrative disclosures. Curation
  details and exclusions are in §2.13, `docs/CONTENT.md` §7 and
  `docs/media-manifest.md`.
- **29 December 2026 emblem and social pass:** converted the supplied choir
  logo to a transparent WebP emblem and installed it across the site; linked
  the official YouTube channel, TikTok profile and 10th-anniversary YouTube
  playlist; updated configuration, workflow, handover docs and manifest. See
  §2.14.
- **29 December 2026 anthem pass:** added the supplied choir anthem recording
  (`We See God's love in All we Do`) and two-page PDF sheet; featured both on
  `/music`, added the PDF to the searchable catalogue (now 166 titles) and
  updated documentation/manifest. See §2.15.
- Recorded every finding and correction in `docs/AUDIT.md`.

### 2.2 Application

- React 18, TypeScript 5.9 (strict), Vite 8, React Router 6, Tailwind CSS 4.
- One shared layout: skip link, sticky header, desktop and mobile navigation,
  footer, scroll manager, error boundary.
- Ten routes plus a branded 404:
  `/`, `/about`, `/ministry`, `/membership`, `/events`, `/music`, `/invite`,
  `/contact`, `/constitution`, `/privacy`.
- Responsive from 280 px to 2560 px, with a mobile menu that traps nothing it
  should not, closes on Escape and navigation, locks background scroll, and
  returns focus to its trigger.
- Self-hosted fonts (Cormorant Garamond + Inter via Fontsource). No Google Fonts
  request.
- Self-hosted WebP imagery, MP4 video, MP3 audio and PDF song/anthem library. No
  image, video or document CDN.
- CSS transitions plus an IntersectionObserver reveal instead of `framer-motion`.
- Per-route title, description, canonical, Open Graph and Twitter metadata.
- Organization/MusicGroup structured data, favicon, PNG app icons, web manifest
  and a 1200×630 social image.

### 2.3 Pages and features

| Page                 | Delivered                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**             | Real hero photo, motto, welcome, four identity threads, five constitutional aims, six activity tiles, rehearsal card, event preview, gallery preview, Music Library promo, final call to action                                                                                                                                                                                                      |
| **About**            | Identity table, mission, vision (labelled editorial), eight values, governance facts, eleven Executive Committee offices with duties, motto and salutation, parish section                                                                                                                                                                                                                           |
| **Our Ministry**     | Six ministries with anchor navigation, explanations, supporting points, rehearsal schedule and caveat                                                                                                                                                                                                                                                                                                |
| **Membership**       | Regular/distant/alumni categories, fees, alumni benefits and conditions, six benefits, five-step joining process, commitments, six FAQs, inquiry form                                                                                                                                                                                                                                                |
| **Events & Gallery** | Featured event area, upcoming list with honest empty state, four-category filterable gallery of 22 real photos, keyboard-accessible lightbox, video gallery with 3 self-hosted clips and posters                                                                                                                                                                                                     |
| **Music Library**    | Featured “Choir anthem” card (`We See God's love in All we Do`, 3:07 audio + two-page PDF, credits from sheet), “Listen” audio card (`Seigneur de la Danse`, 1:47), sheet-music image (`I Believe in God`), 10th-anniversary YouTube playlist link and channel link, searchable A–Z catalogue of 166 song/anthem PDFs with result count, 24-per-page “Show more” pagination and accessible PDF links |
| **Invite SAFAC**     | Five occasion types, fee range and determining factors, transport condition, free member/patron occasions, four-step process, invitation form                                                                                                                                                                                                                                                        |
| **Contact**          | WhatsApp card, phone/email/social rows (YouTube and TikTok linked, Facebook/Instagram placeholders), rehearsal schedule, contact form, map embed or search-link fallback, salutation                                                                                                                                                                                                                 |
| **Constitution**     | Six key facts, PDF download/open, all 22 articles with summaries, authoritative-text disclaimer                                                                                                                                                                                                                                                                                                      |
| **Privacy**          | Plain-language notice describing each form mode, storage, cookies, third parties and user choices                                                                                                                                                                                                                                                                                                    |

### 2.4 Content grounded in the Constitution

Corrected against the Constitution and documented in `docs/AUDIT.md` §3:

- Five official aims (Article III).
- Registration **500 FCFA**, yearly renewal **300 FCFA**, monthly dues
  **100 FCFA** (Article IV).
- Alumni registration **5,000 FCFA**; non-voting; not eligible for office unless
  they return to regular membership (Article IV).
- Distant members: at least **five** choir activities per year plus financial
  obligations (Article IV).
- Observation period of at least **one month** before registration (Article IV).
- Invitation fee range **35,000 – 50,000 FCFA** for non-member events; transport
  additional outside Buea Town / the Buea Deanery (Articles XVIII–XIX).
- Rehearsals **Mondays 3:00 PM** and **Saturdays 4:00 PM**, with the Article XXI
  caveat that times may change.
- Governance: two-year terms, December elections, maximum two successive terms,
  three General Assemblies per year (April, August, December), **60% quorum**
  (Articles V, VIII, IX).

No officer names, founding year, membership counts, testimonials or event dates
were invented. Missing values are placeholders or omitted.

### 2.5 Constitution published

- Authoritative PDF at `/documents/safac-constitution.pdf`.
- Download and open-in-browser actions on `/constitution`.
- All 22 articles summarised in plain language.
- Linked from the home mission section, About governance, the footer and
  Membership.
- Internal reference copy at `docs/reference/safac-constitution.pdf`.

### 2.6 Forms with honest delivery

All three forms share one pipeline: validation, honeypot, transcript with a
reference, copy action and a reset action.

| Configuration                         | Behaviour                                               | User-facing wording         |
| ------------------------------------- | ------------------------------------------------------- | --------------------------- |
| `VITE_FORM_ENDPOINT` set              | JSON `POST`, 15-second timeout; only HTTP 2xx counts    | “Received”                  |
| No endpoint, `VITE_CONTACT_EMAIL` set | Opens a `mailto:` draft                                 | “Nothing has been sent yet” |
| Neither                               | Saves up to 25 inquiries in `localStorage`, offers copy | “Not transmitted”           |

A failed endpoint falls through to email or manual mode so the visitor’s text is
never lost. No screen claims delivery without backend confirmation.

### 2.7 Accessibility

- Skip link and semantic landmarks (`header`, `nav`, `main`, `footer`,
  `address`).
- Active page exposed with `aria-current="page"`.
- Mobile menu with `aria-expanded`, `aria-controls`, Escape handling, focus move
  and focus return.
- Form fields with explicit labels, `aria-invalid`, `aria-describedby`, error
  text and focus-first-error.
- Status messages announced with `role="status"` / `role="alert"`.
- Gallery lightbox: dialog semantics, focus trap, Escape, arrow keys, scroll
  lock, focus restoration.
- Music search input is labelled and results are announced via `role="status"`;
  video/audio use native controls with `preload="metadata"` and accessible
  labels; no autoplay.
- Decorative images use empty alt text; informative images have descriptive alt
  text that does not identify members.
- `prefers-reduced-motion` removes entrance and fade animations.
- Dark/light palette chosen for WCAG AA body contrast.

### 2.8 Performance and security

- No runtime third-party font, image, analytics or script requests.
- Production output at 29 December 2026 build: **~105 KB gzipped JS**,
  **~11.3 KB gzipped CSS**, **4.7 MB WebP photographs** (hashed under
  `dist/assets/`) plus **~195 MB self-hosted media** in `dist/media/` (166
  song/anthem PDFs 167 MiB, 3 videos + posters 23 MiB, 2 MP3s 4.5 MiB, 1 sheet
  image). Media are not fetched until opened/played; song cards are paginated 24
  at a time.
- No secrets in the client; only public `VITE_*` configuration.
- No `dangerouslySetInnerHTML`.
- External links use `rel="noreferrer noopener"`.
- Honeypot plus validation to reduce automated form abuse.
- Dependabot configured for npm and GitHub Actions.

### 2.9 Testing and automation

- **28 Vitest tests** across four files:
  - `src/lib/validation.test.ts` — email, phone, local dates, required,
    minimum length, error ordering.
  - `src/lib/events.test.ts` — sorting without mutation, upcoming/past
    filtering, noon parsing, en-GB formatting, day/month badge.
  - `src/lib/submitInquiry.test.ts` — reference format, transcript header,
    field order, empty-field omission.
  - `src/lib/media.test.ts` — song search normalisation (case, accents,
    apostrophes), multi-term matching, empty/no-match cases, file-size and
    duration formatting.
- Commands: `lint`, `format:check`, `typecheck`, `test`, `build`.
- CI workflow runs all of them on every push and pull request, then verifies the
  build output.
- Deploy workflow repeats lint/typecheck/test/build and publishes to Pages.
- Build-time generation:
  - a shell copy per known route, so deep links return **HTTP 200**;
  - `404.html` for unknown paths;
  - `sitemap.xml`;
  - `robots.txt` with the absolute sitemap URL.

### 2.10 Live verification performed

- All ten routes render with a unique title and a single `h1`.
- Unknown route renders the branded 404 with `noindex, nofollow`.
- `/membership#alumni` returns **200** on the deployed host and scrolls to the
  alumni card.
- Mobile menu opens, locks scroll, and closes on Escape with focus returned;
  the Music link is visible in the mobile menu at 375 px.
- Gallery filter (“Anniversary Celebration” → 10 photos), lightbox open, arrow
  navigation, Escape close and focus return all work; no illustrative disclosure
  appears.
- Music Library: 166 titles reported, first 24 cards, “Show more” → 48, search
  `sanctus` → 12, `popes gloria` matches “Pope's Mass - Gloria”, no-match empty
  state, clear resets to 24; choir anthem audio (187.3 s) and PDF (2 pages) and
  collection audio (107.3 s) play/open; sheet image loads.
- Video gallery: 3 MP4s with posters, native controls, `preload="metadata"`, no
  autoplay; all play with metadata 960×540 (30 s, 46 s, 30 s).
- Empty membership form shows errors, focuses the first invalid field, and makes
  no delivery claim.
- Official emblem loads in header, footer, About and 404; footer and Contact
  link YouTube `@SAFACBueatown` and TikTok `@safac101` with accessible labels;
  Music Library links the supplied 10th-anniversary playlist and channel; no
  third-party player is embedded.
- Headless Chromium checks across all ten routes at 280, 320, 375, 414, 768,
  1024, 1280, 1440, 1920 and 2560 px found no horizontal overflow, no broken
  images, no missing alt labels, no unnamed links/unlabelled inputs and no
  console errors. (Three lazy images flagged on first pass loaded correctly on
  re-check with network idle.)
- Live site re-check after deployment of `1bc54e1` (29 Dec 2026): emblem asset
  loads (HTTP 200), footer YouTube/TikTok links resolve to the exact supplied
  profiles, Music page playlist link matches the supplied URL, and no console
  errors occur.

### 2.11 Documentation

| Document                 | Contents                                                           |
| ------------------------ | ------------------------------------------------------------------ |
| `docs/SRS.md`            | Full requirements specification, traceability, acceptance criteria |
| `docs/ARCHITECTURE.md`   | System design, data flow, component taxonomy, extension guides     |
| `docs/DESIGN_SYSTEM.md`  | Colour, typography, layout, motion, components, voice              |
| `docs/AUDIT.md`          | What the export contained and every factual correction             |
| `docs/CONTENT.md`        | Content sources, editorial rules, placeholder register             |
| `docs/DEPLOYMENT.md`     | Hosting, configuration, form backends, custom domain, rollback     |
| `docs/TESTING.md`        | Automated tests and sixteen manual QA scripts (MT-01–MT-16)        |
| `docs/media-manifest.md` | Output-to-source provenance, media dimensions, exclusions          |
| `docs/SECURITY.md`       | Threat model, disclosure, hardening headers                        |
| `docs/CONTRIBUTING.md`   | Workflow, standards, review checklist                              |
| `docs/adr/`              | Nine Architecture Decision Records (0001–0009)                     |
| `README.md`              | Project overview, quick start, configuration, documentation index  |
| `CHANGELOG.md`           | Unreleased media additions and version 1.0.0 entry                 |
| `LICENSE`, `NOTICE.md`   | MIT for code; SAFAC material, supplied media and rights reserved   |

### 2.12 Repository and deployment

- Public repository created under `BebsYanski/safac-website`.
- Prior commits on `main`:
  1. `dd17ce0` — initial production build.
  2. `ab5dd5a` — per-route static shells for 200 deep links.
  3. `ac3c9f7` — CI and deploy badges.
  4. `bfa7181` — responsive fixes across 280–2560 px (last pre-media commit).
- GitHub Pages enabled with **Source: GitHub Actions**.
- Media integration (29 December 2026):
  - `11be4a7` — supplied photographs, videos, audio, sheet-music image and 165
    PDF song library; CI and deploy passed.
  - `1bc54e1` — official choir emblem, YouTube/TikTok profiles and
    10th-anniversary playlist; CI and deploy passed and the live site was
    re-checked.
  - `883de30` — choir anthem MP3 and two-page sheet PDF (plus Contact social
    link wrap fix at 280 px); CI and deploy passed and live `/music` verified.
- Repository description, homepage URL and topics configured.

### 2.13 Media integration, curation and exclusions (29 December 2026)

All supplied media was reviewed before publication. Raw uploads were moved out of
`public/` into the gitignored `media-source/` folder (~1 GB); only curated,
optimised outputs are tracked. Full source-to-output mapping is in
[`docs/media-manifest.md`](media-manifest.md); content rules are in
[`docs/CONTENT.md`](CONTENT.md) §7.

| Media             | Published                                                         | Notes                                                                                                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Photographs       | 23 WebP in `src/assets/images/` (22 gallery + hero); new OG image | Launch 8, Anniversary 10, Choir & Church 2, Greetings 2; from supplied uploads; alt/captions describe visible content only                                                                                                                       |
| Videos            | 3 MP4 + 3 WebP posters in `public/media/videos/`                  | 30 s, 46 s, 30 s; 960×540 H.264/AAC faststart; native controls; metadata preload; no autoplay; no transcript supplied                                                                                                                            |
| Audio             | 2 MP3 in `public/media/audio/` (4.5 MiB)                          | `Seigneur de la Danse`, 107.3 s (1:47), 128 kbps mono; `We See God's love in All we Do` (SAFAC Buea Anthem), 187.3 s (3:07), 126 kbps stereo; copied unchanged; no title/artist tags existed                                                     |
| Sheet-music image | 1 WebP in `public/media/songs/`                                   | “I Believe in God” by Tony Dieme, Key E, 4/4 Allegretto                                                                                                                                                                                          |
| Song/anthem PDFs  | 166 unique PDFs in `public/media/songs/` (167 MiB)                | 165 collection PDFs with titles from filenames plus the two-page anthem sheet (title/credits from visible sheet); exact SHA-256 duplicates removed; 3 largest collection PDFs compressed with Ghostscript `/ebook` after visual legibility check |

**Excluded from publication (kept only in `media-source/`):**

- Song collection files: `Company-Rules.pdf`,
  `Daniella_CatchUp_Assessment (1).pdf`,
  `Eric-Jorgenson_The-Almanack-of-Naval-Ravikant_Final.pdf`,
  `Yannick Contract_043551.pdf` (unrelated/private documents) and
  `CAMEROON HYMNAL.docx` (not a song PDF).
- `Talk with Doctor Wantim Mabel…` archive/clips: relation to SAFAC is
  unverified and the medical/emergency-advice context is unclear. **Do not
  publish without the choir’s explicit instruction.**
- Seven exact duplicate song PDFs (see manifest).

**Outstanding confirmation:** written consent for identifiable people in the
photos/videos (guardian consent for anyone under 18), rights confirmation for
the sheet music and recordings (including the choir anthem), and a decision on
the withheld talk clips. Raw originals are gitignored and should be backed up
separately.

### 2.14 Official emblem, social profiles and anniversary playlist (29 December 2026)

- **Official emblem:** preserved the supplied `safac logo.jpeg` (323×269 JPEG)
  in gitignored `media-source/Logo/safac-logo-original.jpeg`; converted it to
  `src/assets/images/safac-emblem.webp` with the dark area outside the badge
  made transparent. The raw file was removed from `public/`. `Emblem` now uses
  the bundled asset in the header, footer, About and 404 pages; `VITE_LOGO_URL`
  remains an optional override.
- **Social profiles:** added default YouTube
  (`https://www.youtube.com/@SAFACBueatown`, `@SAFACBueatown`) and TikTok
  (`https://www.tiktok.com/@safac101`, `@safac101`) links to the footer and
  Contact page with accessible labels and a matching TikTok icon.
  `VITE_YOUTUBE_URL` and `VITE_TIKTOK_URL` remain optional overrides; both were
  added to `.env.example`, `src/vite-env.d.ts` and the deploy workflow.
  Facebook and Instagram remain visible “to be added” placeholders.
- **10th-anniversary playlist:** added an external link to
  `https://www.youtube.com/playlist?list=PLhgfGRQ99oNViniehkqmzb8rZQBCdTuxZ` on
  `/music` as the “10th Anniversary playlist”, plus a channel link. The section
  describes it only as choir song renditions from the 10th anniversary on the
  choir’s YouTube channel; no track list, credits or dates were invented and no
  third-party player is embedded.
- **Docs and provenance:** updated README, CHANGELOG, NOTICE, SRS, deployment,
  design-system, testing, content, audit and progress docs plus
  `docs/media-manifest.md`.
- **Verification:** format, lint, typecheck, 28 Vitest tests and production
  build passed. Full browser QA passed with 0 issues on all ten routes from
  280–2560 px; targeted checks verified emblem loading, exact social URLs,
  playlist link/rel/target, placeholders and 280 px overflow. CI and deploy
  passed for `1bc54e1`, and the live site was verified.
- **Still pending after this pass:** the items in §3.1 and §3.2 below —
  especially contact channels, form delivery, Facebook/Instagram URLs, event
  dates, verified officers/history, and written consent/rights confirmation. A
  vector or higher-resolution logo would be optional polish only.

### 2.15 Choir anthem audio and PDF (29 December 2026)

- **Supplied files:** `media-source/safac-anthem/` contains the choir anthem
  MP3 and a two-page scanned sheet PDF, both supplied directly by the user.
  Both were copied unchanged to `public/media/audio/safac-buea-anthem.mp3`
  (2,948,444 bytes) and `public/media/songs/safac-buea-anthem.pdf` (936,379
  bytes); SHA-256 matches the originals and no raw upload was committed.
- **What the files say:** the sheet header visibly reads “We See God's love in
  All we Do (SAFAC BUEA Anthem)”, “Lyrics: SAFAC”, “Music: Asong F. Zisuh”,
  “Key F 4/4”; the two pages contain lyrics with sol-fa notation. The MP3 has
  no title/artist tags; `ffprobe` reports 187.3 s (displayed 3:07), 126 kbps,
  48 kHz stereo. Those are the only credits/details shown on the site.
- **Site integration:** `/music` now opens with a featured “Choir anthem” card
  containing a native audio player (`preload="metadata"`, download link), the
  title/credit line, and Open/Download buttons for the two-page PDF. The PDF was
  also added to the searchable A–Z catalogue (now 166 titles, with `ANTHEM`
  metadata in `src/content/songs.ts`). The Home Music Library promo mentions
  the anthem. No third-party player is embedded and no lyrics/translation/date
  were invented.
- **Docs:** README, CHANGELOG, NOTICE, SRS, architecture, design system,
  testing, content, audit, ADR-0009, this progress log and
  `docs/media-manifest.md` were updated for 166 PDFs, 2 MP3s and anthem
  provenance/credits.
- **Verification:** format, lint, typecheck, 28 Vitest tests and production
  build passed; browser QA verified the featured anthem audio/PDF (both
  preload="metadata", 3:07/1:47 metadata, play/pause, download links, new-tab
  PDF), the 166-title catalogue, search/pagination, all 166 PDF links, and
  responsive layout across 280–2560 px. QA also caught and fixed a 280 px
  Contact page overflow by letting social handle links wrap. CI run
  `52494599672` and Deploy run `52494599462` both passed for `883de30`; the live
  `/music` page was checked for anthem text/credits, 166-title status, audio
  playback, PDF/MP3 responses and zero console or failed-request errors.
- **Pending after this pass:** no new launch blocker was added. Rights
  confirmation for the anthem recording and sheet remains part of B-9, and
  confirming the handwritten credit spelling for publication is listed as R-9.
  All other pending items remain in §3.1 and §3.2.

---

## 3. What remains

### 3.1 Launch blockers — required from the choir

These are the items without which the site should not be promoted as an official
contact channel. **Already resolved:** B-4 (official emblem supplied, converted
to transparent WebP and installed); supplied photographs, videos, audio
(including the choir anthem), sheet music and song PDFs; and the
YouTube/TikTok profiles and 10th-anniversary playlist (see §2.14–§2.15).

| #   | Item                                                  | Why it blocks launch                                                                                                                            | Current state                                                      |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| B-1 | Confirmed **email address**                           | Contact page and email fallback are empty                                                                                                       | Placeholder “to be added”                                          |
| B-2 | Confirmed **phone / WhatsApp number**                 | Quickest contact route is missing                                                                                                               | WhatsApp card explains that no number is connected                 |
| B-3 | **Form delivery decision** (endpoint or email)        | Without it, forms only save on the visitor’s device                                                                                             | Manual fallback active                                             |
| B-5 | **Written consent for published photos and videos**   | 23 photos and 3 clips are live from supplied files; explicit consent for identifiable people (guardian consent for minors) is still recommended | Supplied media integrated; consent confirmation pending            |
| B-6 | **Approval to publish the Constitution**              | PDF and summaries are already public                                                                                                            | Published; written confirmation still desirable                    |
| B-7 | **Event dates, or confirmation that none are public** | Events page is intentionally empty                                                                                                              | Empty, honest state                                                |
| B-8 | **Named data-protection contact**                     | Privacy notice tells visitors where to request correction/deletion                                                                              | Points to the contact page, which is not yet connected             |
| B-9 | **Rights confirmation for song PDFs and audio**       | 166 PDFs, 2 MP3s and a sheet image are published from the supplied collection and anthem                                                        | Supplied collection/anthem integrated; rights confirmation pending |

### 3.2 Recommended before promotion — from the choir

| #   | Item                                                                                       | Benefit                                                                   |
| --- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| R-1 | Social profile URLs (Facebook, Instagram)                                                  | YouTube and TikTok supplied; replaces remaining two placeholders          |
| R-2 | Parish map embed URL or exact coordinates                                                  | Replaces the Google Maps search fallback                                  |
| R-3 | Founding year and a short verified history                                                 | Allows a real “Our story” section instead of omission                     |
| R-4 | Current officer names, with consent                                                        | Allows the governance section to name the committee                       |
| R-5 | Mass schedule and which Masses the choir sings                                             | Helps visitors find the choir                                             |
| R-6 | Patron feast date and how it is celebrated                                                 | Enriches identity and events                                              |
| R-7 | Confirmation of the official name, parish, town, motto and salutation                      | Removes any doubt about identity details                                  |
| R-8 | Language decision (English only, or English + French)                                      | Determines whether translation work is scheduled                          |
| R-9 | Confirmation of anthem sheet credits (as written: “Lyrics: SAFAC · Music: Asong F. Zisuh”) | Confirms spelling/attribution matches choir records; shown from the sheet |

### 3.3 Optional enrichment — from the choir

- Captions/transcripts for the three published video clips, or credit/date
  details for them.
- Additional audio recordings with titles, performers and rights confirmation.
- Historical photographs, posters, programmes and press features for a history
  or archive section (beyond the 22 published gallery photos).
- Official registration/membership form as a downloadable PDF.
- Choir profile or biography document.
- Testimonials from members, parishioners or families the choir has served —
  only with written consent.
- Custom domain name (e.g. `safac.cm` or similar).

### 3.4 Engineering follow-ups — no choir action required unless requested

| #    | Task                                                                  | Notes                                                                                                                                                 |
| ---- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| E-1  | Review and merge four open Dependabot PRs                             | npm minor/patch group, setup-node, configure-pages, deploy-pages                                                                                      |
| E-2  | Add video support                                                     | **Done** — 3 self-hosted H.264/AAC clips with posters, native controls, metadata-only preload, no autoplay; captions still need a transcript          |
| E-3  | Add an audio player and music library                                 | **Done** — two audio players, featured anthem audio/PDF, sheet image and searchable 166-PDF catalogue at `/music`; rights confirmation tracked as B-9 |
| E-4  | Event detail pages and an `.ics` calendar feed                        | Useful once real dates exist                                                                                                                          |
| E-5  | Per-route prerendering for social crawlers                            | Current metadata is set client-side; static shells fix status codes but not per-page OG tags for non-JS crawlers                                      |
| E-6  | French translation and language switcher                              | Only if the choir wants it                                                                                                                            |
| E-7  | Privacy-respecting analytics                                          | Only with a written decision; currently none                                                                                                          |
| E-8  | End-to-end browser tests and automated accessibility checks           | Worth adding if the site grows accounts, payments or a CMS                                                                                            |
| E-9  | CMS or GitHub-based editor for non-technical updates                  | Only if content editing becomes a burden                                                                                                              |
| E-10 | Captions/transcripts for the video clips and a media-consent register | Needs choir-supplied transcript, dates, credits and consent records                                                                                   |
| E-11 | Off-machine backup of raw `media-source/` originals                   | Raw uploads are intentionally gitignored; keep a separate backed-up copy                                                                              |

### 3.5 Known limitations

- **Media consent and rights**: photos, videos, audio and song PDFs were supplied
  by the user for the site, but written consent from identifiable people and
  third-party rights confirmation are still recommended (B-5, B-9). The site
  carries a rights note on `/music` and `NOTICE.md` reserves media rights.
- **Withheld media**: the Talk with Doctor Wantim Mabel clips are excluded
  because their relation to SAFAC is unverified and the medical/emergency-advice
  context is unclear.
- **Video captions**: the 3 clips play with sound and have no captions because no
  transcript was supplied; the page states this.
- **Media in Git**: 166 song/anthem PDFs (~167 MiB) and video/audio are
  committed under `public/media/`; future growth should consider external
  storage. Raw originals live only in the local gitignored `media-source/`
  folder.
- **Derived titles**: PDF titles come from supplied filenames, so some include
  version/qualifier suffixes or non-standard capitalisation; no facts were
  invented to “clean” them.
- **No server render**: per-page Open Graph tags are applied in the browser.
  Static route shells return 200, but crawlers that ignore JavaScript still see
  the base metadata.
- **No CMS**: content changes are code changes plus a redeploy.
- **No analytics**: the choir cannot see traffic. This is deliberate.
- **Forms are not a real inbox** until B-1/B-3 are resolved.
- **No accounts, payments or member portal**, by design.
- **English only** in v1.
- **GitHub Pages** serves unknown paths with a 404 status; known routes return
  200 via generated shells.

---

## 4. What is needed from you

This is the complete asset and decision request. You do not need to supply
everything at once. The **minimum launch package** is B-1, B-2, B-3, B-5 and
B-7; §4.9 lists it separately.

### 4.1 Contact details and technical decisions

Please provide or decide:

| Item                      | What to send                                                                   | Where it is used                                                                             |
| ------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| **Email**                 | The address that should receive website inquiries                              | Contact page, email fallback, privacy requests                                               |
| **Phone**                 | Public phone number, with country code                                         | Contact page                                                                                 |
| **WhatsApp**              | International number, digits only (e.g. `2376XXXXXXXX`)                        | Contact card, form fallbacks                                                                 |
| **Inquiry inbox owner**   | Who monitors the inbox and how quickly                                         | Operational, not displayed                                                                   |
| **Form provider**         | Formspree, Basin, your own function, or “email only”                           | `VITE_FORM_ENDPOINT`                                                                         |
| **Form provider account** | Create it under the choir’s ownership, not a volunteer’s personal account      | So the choir retains control                                                                 |
| **Data retention**        | How long inquiry messages should be kept                                       | Privacy notice and provider settings                                                         |
| **Map**                   | Google Maps embed URL, or exact address/coordinates                            | Contact page                                                                                 |
| **Facebook URL**          | Full profile/page URL                                                          | Contact page, footer                                                                         |
| **YouTube URL**           | Channel or playlist URL                                                        | **Supplied:** `https://www.youtube.com/@SAFACBueatown`; optional `VITE_YOUTUBE_URL` override |
| **Instagram URL**         | Full profile URL                                                               | Contact page, footer                                                                         |
| **TikTok URL**            | Full profile URL                                                               | **Supplied:** `https://www.tiktok.com/@safac101`; optional `VITE_TIKTOK_URL` override        |
| **Custom domain**         | Domain name, if you own one                                                    | Canonical URLs, OG tags, sitemap                                                             |
| **GitHub ownership**      | Should the repository stay under `BebsYanski` or move to a choir organisation? | Long-term maintenance and access                                                             |
| **Maintainer access**     | Who should have admin/write access                                             | Continuity if the current maintainer is unavailable                                          |

**How configuration is applied:** these values are build-time variables. They are
entered under **GitHub → Settings → Secrets and variables → Actions →
Variables** (not secrets), and the deploy workflow passes them into the build.
The names are listed in `.env.example` and `docs/DEPLOYMENT.md` §3.

### 4.2 Brand assets

| Asset                   | Format                                                           | Notes                                                                                                     |
| ----------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Official emblem / logo  | **SVG preferred**, or PNG with transparency at 1024 px or larger | **Supplied:** 323×269 JPEG converted to transparent WebP and installed; higher-resolution/vector optional |
| Monochrome logo         | SVG or PNG                                                       | For dark backgrounds and favicons                                                                         |
| Logo mark only          | SVG/PNG                                                          | For the 32 px favicon and app icons                                                                       |
| Brand guidelines        | PDF, if they exist                                               | Colours, type, clear space, misuse rules                                                                  |
| Official letterhead     | PDF, optional                                                    | Useful for downloadable forms, not necessarily the website                                                |
| Confirmation of colours | Hex values, optional                                             | Current palette is navy `#08122a`, gold `#c49a3f`, ivory `#fdfbf6`; confirm or correct                    |

The supplied raster emblem is already installed. A vector or higher-resolution
original (not a screenshot) is optional and would improve quality if a much
larger version is ever needed.

### 4.3 Photographs

**Supplied and published (29 December 2026):** 22 gallery photos plus a dedicated
hero image, converted to WebP in `src/assets/images/` across four categories
(Christmas Uniform Launch, Anniversary Celebration, Choir & Church, Greetings).
A real choir photo also forms the social sharing image.

**Still useful from the choir:**

| Item                                                                                        | Why                                                                           |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Written publication consent for identifiable members (guardian consent for anyone under 18) | Protects the choir and members; tracks with B-5                               |
| Photographer credit or a decision to remain uncredited                                      | Lets the choir credit photographers properly if desired                       |
| Confirmation of event dates/names if captions should say more                               | Current captions describe only what is visible                                |
| Higher-resolution or additional originals for future sections                               | Optional; current hero is 2200 px and gallery assets 1600 px on the long edge |

Consent and rights guidance: keep a simple index (file name, event, people
pictured, photographer, permission confirmed). If a photo must be removed later,
tell the maintainer and it will be removed from the site and assets.

### 4.4 Video

**Supplied and published (29 December 2026):** three short excerpts from the
Christmas uniform launch footage are shown on Events & Gallery in a self-hosted
video gallery with posters, native controls and `preload="metadata"`. The page
notes that clips play with sound and have no captions because no transcript was
supplied.

**Still useful from the choir:**

- Confirmation that the three clips may be published and consent from
  identifiable people in them (B-5).
- A transcript or captions if captions should be added later (P-17).
- Confirmed event title/date and any credits, if those should appear.
- A decision on the withheld `Talk with Doctor Wantim Mabel…` clips — currently
  excluded because their relation to SAFAC and medical/emergency context are
  unverified.
- Optional additional clips (MP4 H.264/AAC, ideally under 50 MB each, with
  permission and no unlicensed background music).

### 4.5 Audio

**Supplied and published (29 December 2026):** `Seigneur de la Danse` (1:47,
MP3) and the choir anthem `We See God's love in All we Do` (3:07, MP3, with its
two-page sheet PDF) are on `/music` with native controls and download links.
The collection file had no title/artist tags, so no performer, composer, date or
event was invented for it. The anthem title, lyrics/music credits, key and time
signature are read from the supplied sheet (“We See God's love in All we Do
(SAFAC BUEA Anthem)”, “Lyrics: SAFAC”, “Music: Asong F. Zisuh”, Key F 4/4).

**Still useful from the choir:**

- Confirmation that the choir may publish both recordings and the anthem sheet,
  plus any corrections to the anthem credits if the handwritten spelling should
  be adjusted (B-9, R-9).
- Additional recordings (3–10, MP3 192–320 kbps or WAV) with titles and rights
  confirmation if the library should grow.

### 4.6 Documents

Please send the current, final versions:

| Document                                       | Purpose                                                                                                                                                                                    | Format                        |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| **SAFAC Constitution**                         | Authoritative PDF already published; confirm this is the current adopted text                                                                                                              | Text-based PDF                |
| **Song collection**                            | Supplied Dec 2026: 165 curated collection PDFs plus the 2-page choir anthem PDF, two MP3s (incl. anthem) and sheet image published; confirm publication rights and flag any file to remove | PDF / MP3 / image             |
| Any **amendments** since the published version | Keep summaries accurate                                                                                                                                                                    | PDF/DOCX                      |
| **Registration / membership form**             | Optional download for prospective members                                                                                                                                                  | PDF                           |
| **Choir profile / biography**                  | Source for a verified history section                                                                                                                                                      | PDF/DOCX                      |
| **Rules or policies** beyond the Constitution  | Only if they should be public                                                                                                                                                              | PDF/DOCX                      |
| **Event programmes, posters, flyers**          | History/archive section, if wanted                                                                                                                                                         | PDF or high-resolution images |
| **Press articles or features**                 | Media/archive section, if wanted                                                                                                                                                           | PDF or links                  |
| **Parish approval letter**                     | If the parish requires written approval for the website                                                                                                                                    | PDF                           |
| **Photo/video consent forms**                  | Evidence of permission                                                                                                                                                                     | PDF or signed forms           |
| **Brand guidelines**                           | Consistency                                                                                                                                                                                | PDF                           |
| **Historical timeline or key dates**           | “Our story” section                                                                                                                                                                        | DOCX or plain text            |

For scanned documents, scan at **300 dpi** and keep pages straight. Text-based
PDFs are preferred over scans.

### 4.7 Written content

Please provide or confirm:

- Official name, abbreviation, parish, town, motto and salutation.
- **Founding year** and a short history: 3–6 paragraphs with dates, milestones
  and any former names or parishes.
- Current **officer list**: office, name, optionally a short biography and photo,
  with each person’s consent.
- **Membership numbers**, only if you want them published. Otherwise they stay
  omitted.
- **Mass schedule** and which Masses the choir normally sings.
- **Patron feast** date and how it is celebrated.
- **Event calendar**: title, date, time, venue, description and category for each
  announced event.
- **Frequently asked questions** you want added or corrected.
- Any wording you **do not** want published (e.g. personal phone numbers).
- Confirmation that the current membership and invitation wording matches
  current practice.

### 4.8 Legal and privacy

- Written approval to publish the Constitution and its summaries.
- Written permission for all photographs, video and audio.
- Guardian consent for identifiable minors.
- Confirmation of who handles data requests (access, correction, deletion).
- Approval of the privacy notice wording, especially once a form endpoint is
  connected.
- Decision on inquiry retention and who can access the inbox.
- If a form provider is used, confirmation that its terms are acceptable to the
  choir.

### 4.9 Minimum launch package

Photographs, video, audio (including the choir anthem), song files, the
official emblem, and the YouTube/TikTok profiles and 10th-anniversary playlist
have been supplied and integrated. The remaining items unblock a credible
launch:

1. **Email address** and/or **WhatsApp number**.
2. **Form decision**: endpoint URL or “use email only”.
3. **Event dates**, or a clear “no public events yet”.
4. **Confirmation** that the Constitution may remain published.
5. **One named person** responsible for answering inquiries.
6. **Written consent and rights confirmation** for the published photos, videos,
   audio and song PDFs (recommended before active promotion).

Optional polish: a vector or higher-resolution logo and Facebook/Instagram
profile URLs.

### 4.10 How to send the assets

- Use a shared folder (Google Drive, OneDrive, Dropbox) rather than chat apps,
  which compress images and video.
- Suggested folder structure:

  ```text
  SAFAC-website-assets/
  ├── brand/          logo.svg, logo-monochrome.svg, guidelines.pdf
  ├── photos/         originals + captions sheet
  ├── video/          mp4 files or links.txt
  ├── audio/          mp3/wav + credits.txt
  ├── documents/      constitution.pdf, forms, history, approvals
  └── text/           officer list, event calendar, corrections
  ```

- Include a simple index sheet with columns: file name, title/caption, event,
  date, people shown, photographer/credit, permission confirmed.
- Send the folder link to the maintainer, or open a GitHub issue with the link.
- **Do not** commit large media directly to the repository; originals will be
  optimised, converted to WebP/MP4, and then added.
- For photos, send originals or “document” quality in chat if Drive is not
  possible — never “standard” WhatsApp photo compression.

### 4.11 What happens after you send assets

1. Review formats, permissions and sizes; anything unclear is queried before
   publication.
2. Keep raw originals in the gitignored `media-source/` folder, then optimise
   and convert the curated selections to WebP / MP4 / MP3 / PDF as appropriate.
3. Photographs and captions are added to `src/content/images.ts` and
   `src/content/gallery.ts`; videos to `src/content/videos.ts`; songs/audio to
   `src/content/songs.ts`. Provenance is recorded in `docs/media-manifest.md`.
4. Excluded or private files are listed rather than published. (The original
   illustrative placeholders and disclosures were removed once supplied media
   replaced them; `NOTICE.md` and `docs/CONTENT.md` were updated.)
5. Events, officers and history are added to typed content modules only when
   verified.
6. Video/audio players and the music library are updated if further media and
   hosting decisions are supplied.
7. Contact variables and the form endpoint are configured in GitHub.
8. The full check suite runs; the site is redeployed and verified on the live
   URL.
9. This progress document, `docs/CONTENT.md` and `docs/media-manifest.md` are
   updated with what is real and what is still missing.

---

## 5. Launch checklist

| #   | Task                                                    | Owner                  | Status               |
| --- | ------------------------------------------------------- | ---------------------- | -------------------- |
| 1   | Code, pages, tests, CI and deployment                   | Maintainer             | Done                 |
| 2   | Constitution published and summarised                   | Maintainer             | Done                 |
| 3   | Privacy notice written                                  | Maintainer             | Done                 |
| 4   | Official logo supplied and installed                    | **Choir**              | Done (29 Dec 2026)   |
| 5   | Email / phone / WhatsApp supplied and configured        | **Choir**              | Waiting              |
| 6   | Form endpoint created and configured                    | **Choir + maintainer** | Waiting              |
| 7   | Official photographs supplied, optimised and installed  | **Choir + maintainer** | Done (29 Dec 2026)   |
| 8   | Illustrative disclosures removed after replacement      | Maintainer             | Done (29 Dec 2026)   |
| 9   | Event calendar supplied and published                   | **Choir**              | Waiting              |
| 10  | Officer names/history approved (optional)               | **Choir**              | Waiting              |
| 11  | Video/audio/song library supplied and players built     | **Choir + maintainer** | Done (29 Dec 2026)   |
| 12  | Domain configured (optional)                            | **Choir + maintainer** | Not started          |
| 13  | Final launch QA on the live URL                         | Maintainer             | After 4–8            |
| 14  | Promote the site (parish bulletin, social media)        | **Choir**              | After launch         |
| 15  | Written consent/rights confirmation for published media | **Choir**              | Recommended; pending |
| 16  | Off-machine backup of raw `media-source/` originals     | Maintainer             | Recommended; pending |
| 17  | Decision on withheld Doctor Wantim Mabel clips          | **Choir**              | Pending              |
| 18  | Choir anthem audio and PDF supplied and integrated      | **Choir + maintainer** | Done (29 Dec 2026)   |

---

## 6. Decisions needed from you

Please answer these directly; each has a default if you have no preference:

1. **Contact channels:** What email, phone and WhatsApp number may be published?
2. **Forms:** Do you want a form service (Formspree/Basin), your own endpoint, or
   email only?
3. **Inbox owner:** Who will monitor and answer inquiries, and within what time?
4. **Photo and video consent:** Who can confirm written permission for the
   identifiable members in the photos and videos already supplied?
5. **Logo:** The supplied JPEG has been installed as a transparent WebP; do you also have an official vector or higher-resolution original?
6. **Events:** Are there any dates to announce now?
7. **Officers:** Should current officer names be published?
8. **History:** Should the founding year and history be published? If so, send
   the verified text.
9. **Media rights:** Do you confirm the choir may publish the supplied video,
   audio, choir anthem recording/sheet, sheet-music image and song PDFs? Should
   the withheld Doctor Wantim Mabel clips remain unpublished? Are the anthem
   sheet credits (“Lyrics: SAFAC · Music: Asong F. Zisuh”) correct as written?
10. **Language:** English only, or English and French?
11. **Domain:** Do you own or want a custom domain?
12. **Ownership:** Should the GitHub repository remain with `BebsYanski` or move
    to a choir-controlled organisation?
13. **Analytics:** Do you want privacy-respecting traffic statistics, or none?
    Default: none.

---

## 7. Current file and content map

| Area                                       | Location                                                             |
| ------------------------------------------ | -------------------------------------------------------------------- |
| Site configuration, fees, contact env vars | `src/content/site.ts`                                                |
| Images and alt text                        | `src/content/images.ts`, `src/assets/images/`                        |
| Gallery categories and captions            | `src/content/gallery.ts`                                             |
| Videos, posters and durations              | `src/content/videos.ts`, `public/media/videos/`                      |
| Songs, choir anthem, audio, sheet image    | `src/content/songs.ts`, `public/media/songs/`, `public/media/audio/` |
| Media provenance, curation and exclusions  | `docs/media-manifest.md`, `docs/CONTENT.md` §7                       |
| Music Library page and helpers             | `src/pages/MusicPage.tsx`, `src/lib/media.ts`                        |
| Events (currently empty)                   | `src/content/events.ts`                                              |
| Membership content and FAQs                | `src/content/membership.ts`                                          |
| Invitation content                         | `src/content/invite.ts`                                              |
| Ministries                                 | `src/content/ministry.ts`                                            |
| Offices and duties                         | `src/content/officers.ts`                                            |
| Constitution summaries and key facts       | `src/content/constitution.ts`                                        |
| Placeholder register                       | `docs/CONTENT.md` §4                                                 |
| Asset and decision request                 | This document, §4                                                    |
| Deployment configuration                   | `docs/DEPLOYMENT.md`                                                 |
| Manual QA scripts                          | `docs/TESTING.md` §4                                                 |

---

_This document should be updated whenever an asset is received, a placeholder is
filled, or a launch blocker is cleared. The single source of truth for missing
content remains `docs/CONTENT.md` §4._
