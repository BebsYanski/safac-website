# Architecture

**Project:** SAFAC Website
**Status:** Implemented baseline
**Last updated:** 12 December 2026

This document explains how the site is built, why it is built that way, and
where to change it. It complements the requirements in `docs/SRS.md` and the
decisions recorded in `docs/adr/`.

---

## 1. Architectural goals

| Goal                               | Consequence                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| Publish with no server or database | Static SPA, all content compiled into the bundle, GitHub Pages hosting                 |
| Never invent facts about the choir | Typed content modules with explicit placeholders; Constitution as source of truth      |
| Work well on a phone in Cameroon   | Mobile-first layout, self-hosted WebP imagery, small bundle, no runtime CDN dependency |
| Be maintainable by a small team    | One framework, one styling system, typed content, strong lint/type checks              |
| Be honest about form delivery      | Three-mode submission pipeline with explicit status language                           |
| Be accessible                      | Semantic landmarks, keyboard support, focus management, reduced motion                 |
| Deploy safely                      | CI on every push/PR, automated Pages deployment, SPA fallback                          |

---

## 2. System context

```mermaid
flowchart TB
  subgraph Browser
    App[React SPA]
    LS[(localStorage)]
  end

  Host[GitHub Pages<br/>static files] -->|HTML, JS, CSS, assets| App
  App -->|optional JSON POST| Form[Form endpoint]
  App -->|optional mailto| Mail[Email client]
  App <-->|fallback, max 25| LS
  App -->|download| PDF[Constitution PDF]
  CDN[No runtime CDN] -.-> App
```

There is no application server, no database and no authentication. The only
runtime integrations are optional: a form endpoint, the visitor’s mail client and
an optional map iframe.

---

## 3. Technology stack

| Layer       | Choice                                                | Why                                                           |
| ----------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| UI          | React 18 + TypeScript 5.9 (strict)                    | Mature, widely understood, strong typing for content          |
| Build       | Vite 8                                                | Fast dev server, small output, first-class static deployment  |
| Routing     | React Router 6 (`BrowserRouter`)                      | Familiar, supports nested layout routes and hash navigation   |
| Styling     | Tailwind CSS 4 with `@theme` tokens                   | Design tokens in one place; no runtime CSS-in-JS              |
| Icons       | `lucide-react`                                        | Small tree-shaken SVG icon set matching the design            |
| Utilities   | `clsx` + `tailwind-merge`                             | Predictable class composition                                 |
| Fonts       | `@fontsource/inter`, `@fontsource/cormorant-garamond` | Self-hosted, no Google Fonts request                          |
| Tests       | Vitest                                                | Shares the Vite transform pipeline; fast unit tests           |
| Lint/format | ESLint 9 (flat config) + Prettier                     | Consistent code, catches unused imports and type-aware issues |
| Hosting     | GitHub Pages                                          | Zero cost, no server maintenance, HTTPS by default            |
| CI/CD       | GitHub Actions                                        | Lint, typecheck, test, build, deploy                          |

Explicitly **not** used: Next.js, a CMS, a state-management library, CSS-in-JS,
framer-motion, date-fns, analytics, service workers. See ADR-0001 and ADR-0008.

---

## 4. Directory structure

```text
safac-website/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml               # lint, typecheck, test, build on PR/push
│   │   └── deploy.yml           # build + deploy to GitHub Pages on main
│   ├── dependabot.yml
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docs/
│   ├── SRS.md                   # requirements
│   ├── media-manifest.md        # curated output ↔ source provenance
│   ├── ARCHITECTURE.md          # this file
│   ├── DESIGN_SYSTEM.md         # visual and interaction rules
│   ├── AUDIT.md                 # what was found and changed
│   ├── CONTENT.md               # sources, placeholders, editorial rules
│   ├── DEPLOYMENT.md            # hosting and configuration
│   ├── CONTRIBUTING.md          # workflow and standards
│   ├── TESTING.md               # test strategy and QA
│   ├── SECURITY.md              # threat model
│   ├── adr/                     # architecture decision records
│   └── reference/               # internal copy of the Constitution PDF
├── media-source/                # gitignored raw uploads (not committed/built)
├── public/
│   ├── documents/safac-constitution.pdf
│   ├── media/
│   │   ├── songs/               # 166 curated PDFs (incl. anthem) + sheet-music WebP
│   │   ├── audio/               # Seigneur de la Danse.mp3, safac-buea-anthem.mp3
│   │   └── videos/              # 3 MP4 clips + 3 WebP posters
│   ├── favicon.svg / png icons
│   ├── og-image.jpg
│   ├── robots.txt
│   └── site.webmanifest
├── scripts/
│   └── postbuild.mjs            # route shells, 404.html, sitemap, robots
├── src/
│   ├── assets/images/           # 23 self-hosted WebP photographs
│   ├── components/
│   │   ├── events/              # UpcomingEvents
│   │   ├── forms/               # Field, forms, notices, honeypot
│   │   ├── gallery/             # Gallery, Lightbox
│   │   ├── layout/              # shell, header, footer, scroll, boundary
│   │   ├── video/               # VideoGallery
│   │   └── ui/                  # Button, PageHero, SectionHeading, etc.
│   ├── content/                 # typed content: identity, events, songs, videos, images
│   ├── hooks/                   # useInquiryForm, useDocumentMeta, scroll lock
│   ├── lib/                     # validation, events, media search/formatting, submission, clipboard, cn
│   ├── pages/                   # one component per route
│   ├── styles/index.css         # Tailwind import + design tokens + base styles
│   ├── App.tsx                  # route table
│   ├── main.tsx                 # fonts, router, root render
│   └── vite-env.d.ts
├── index.html                   # static shell, base SEO, JSON-LD
├── eslint.config.js
├── tsconfig.json
├── vite.config.ts
├── package.json
└── README.md
```

### Why this shape

- **Pages vs components:** pages own route-level composition and document meta;
  components are reusable and have no route knowledge.
- **Content vs components:** anything the choir may edit lives in `src/content`.
  Components never contain facts, fees or dates.
- **Hooks vs lib:** hooks own React lifecycle; `lib` owns pure functions that are
  easy to unit test.
- **Public vs assets:** files that must keep a stable URL or are downloaded
  directly (Constitution, song PDFs, audio, videos, posters, icons, social image,
  robots) live in `public/media/` or `public/`; images that should be
  fingerprinted and base-path-aware are imported from `src/assets/`.
- **Raw vs published media:** raw uploads stay in gitignored `media-source/`;
  only curated outputs are committed. Stable public paths are resolved with
  `assetUrl()` so GitHub Pages’ `/safac-website/` base path works.

---

## 5. Routing and navigation

```text
/            HomePage
/about       AboutPage
/ministry    MinistryPage
/membership  MembershipPage
/events      EventsPage
/music       MusicPage
/invite      InvitePage
/contact     ContactPage
/constitution ConstitutionPage
/privacy     PrivacyPage
*            NotFoundPage
```

`App.tsx` declares a layout route (`SiteLayout`) with `<Outlet />`. Every page
renders inside the same header/footer shell.

### Base path

GitHub Pages serves repository sites from `https://<user>.github.io/<repo>/`.
`vite.config.ts` sets:

```ts
const base = process.env.GITHUB_ACTIONS === 'true' ? '/safac-website/' : '/'
```

`main.tsx` derives the router basename from `import.meta.env.BASE_URL`, so links
work in both local development and deployment without manual edits.

### Scroll behaviour

`ScrollManager` listens to `pathname` and `hash`:

- No hash → scroll to top on navigation.
- Hash → scroll the target into view (for `/membership#alumni` and ministry
  anchors).
- `history.scrollRestoration = 'manual'` prevents the browser from restoring a
  stale position over the intended behaviour.

---

## 6. Content model

Content is code, not a CMS. Every module exports typed constants:

| Module                    | Responsibility                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `content/site.ts`         | Identity, navigation, contact configuration, fees, rehearsals, documents, URL helpers    |
| `content/images.ts`       | Image imports and descriptive alt text                                                   |
| `content/home.ts`         | Identity threads, five aims, activity tiles                                              |
| `content/about.ts`        | Mission, values, identity rows, governance facts, vision                                 |
| `content/officers.ts`     | Executive offices and duties                                                             |
| `content/ministry.ts`     | Six ministries                                                                           |
| `content/membership.ts`   | Categories, offers, steps, commitments, FAQs                                             |
| `content/invite.ts`       | Occasions, terms, next steps                                                             |
| `content/events.ts`       | Event type and published events                                                          |
| `content/gallery.ts`      | Four gallery categories and 22 photos                                                    |
| `content/songs.ts`        | 166 song/anthem PDFs (title, path, pages, bytes), choir anthem, audio track, sheet image |
| `content/videos.ts`       | Three video clips (title, description, file, poster, duration)                           |
| `content/constitution.ts` | Article summaries and key facts                                                          |

### Benefits

- TypeScript fails the build if an event misses a field or a photo references an
  unknown image key.
- A single edit updates every surface (home preview, events page, filters).
- No runtime fetch, no loading spinner, no cache invalidation.

### Trade-off

Editing requires a developer or a technically comfortable volunteer, and a
redeploy. That is acceptable for this site’s update frequency. ADR-0003 records
the decision and the migration path to a CMS.

### Media storage and loading (ADR-0009)

- Photos are imported from `src/assets/images/` (Vite fingerprints them);
  song PDFs, audio, videos and posters use stable `public/media/...` URLs with
  `assetUrl()`.
- Raw uploads are preserved outside Git in `media-source/`; source-to-output
  provenance and exclusions are recorded in `docs/media-manifest.md` and
  `docs/CONTENT.md` §7. Metadata to 29 December 2026 classes: 166 song/anthem
  PDFs (167 MiB), 3 MP4 clips + posters (23 MiB), 2 MP3s (4.5 MiB), 23 WebP
  photos (4.7 MiB).
- Only the first 24 song titles render initially; “Show more” adds 24 at a time.
  Search runs client-side over titles with `useDeferredValue`.
- Videos use `preload="metadata"`, native controls and posters; nothing streams
  until the visitor plays a clip. Audio also uses `preload="metadata"`.
- Song PDF links open in a new tab with `rel="noreferrer noopener"`; no PDF is
  embedded or fetched into the page.

### Configuration

Operational values are read from `import.meta.env` at build time:

```ts
email: envString(env.VITE_CONTACT_EMAIL)
```

`content/site.ts` normalises empty strings to `null`. Components branch on
`null` and render placeholders. This is what allows the same codebase to build a
preview with no contact details and a complete production site with them.

---

## 7. UI composition

```mermaid
flowchart TD
  App --> SiteLayout
  SiteLayout --> SiteHeader
  SiteLayout --> Outlet[Route page]
  SiteLayout --> SiteFooter
  Outlet --> Pages
  Pages --> UI[UI primitives]
  Pages --> Domain[Events / Gallery / Forms]
  Domain --> UI
  Domain --> Lib[lib/*]
  Domain --> Content[content/*]
  UI --> Content
```

### Component taxonomy

| Layer      | Examples                                                                                                      | Rules                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Primitives | `Button`, `Field`, `Notice`, `Placeholder`, `SectionHeading`, `PageHero`, `Reveal`, `Emblem`, `RehearsalNote` | No route knowledge; accept props; compose freely   |
| Domain     | `MembershipForm`, `InviteForm`, `ContactForm`, `UpcomingEvents`, `Gallery`, `Lightbox`, `VideoGallery`        | Own a focused interaction; may use content and lib |
| Layout     | `SiteLayout`, `SiteHeader`, `SiteFooter`, `ScrollManager`, `ErrorBoundary`                                    | Own global structure and behaviour                 |
| Pages      | `HomePage`, `AboutPage`, …                                                                                    | Compose sections, set document metadata            |

### State

There is no global store. State is local and ephemeral:

- Mobile menu: `useState` in `SiteHeader`, body lock and Escape handling in
  effects.
- Form values/errors/status: `useInquiryForm`.
- Gallery filter and lightbox index: `Gallery`.
- Document metadata: effect in `useDocumentMeta`.

This is deliberate: no cross-page state is needed, and local state keeps the
bundle small.

---

## 8. Styling architecture

Tailwind CSS 4 is configured entirely in `src/styles/index.css`:

```css
@theme {
  --font-serif: 'Cormorant Garamond', …;
  --font-sans: 'Inter', …;
  --color-navy-950: #08122a;
  --color-gold-500: #c49a3f;
  --color-ivory-50: #fdfbf6;
  …
}
```

- **Tokens, not arbitrary hex:** components use `bg-navy-950`, `text-gold-300`,
  etc.
- **Two typefaces only:** Cormorant Garamond for display, Inter for UI/body.
- **`cn()`:** merges conditional classes and resolves Tailwind conflicts
  (important for `Button` overrides).
- **Custom CSS is limited to:** base typography, focus rings, selection, the
  reveal transition, two keyframes and reduced-motion overrides.

See `docs/DESIGN_SYSTEM.md` for usage rules.

---

## 9. Inquiry pipeline

```mermaid
flowchart TD
  Submit[Form submit] --> Honeypot{Honeypot filled?}
  Honeypot -->|yes| Silent[Ignore quietly]
  Honeypot -->|no| Validate{Valid?}
  Validate -->|no| Errors[Show errors, focus first]
  Validate -->|yes| Endpoint{VITE_FORM_ENDPOINT?}
  Endpoint -->|yes| Post[POST JSON, 15 s timeout]
  Post -->|2xx| Sent[sent]
  Post -->|failure| Email{VITE_CONTACT_EMAIL?}
  Endpoint -->|no| Email
  Email -->|yes| Mail[email: mailto draft]
  Email -->|no| Manual[manual: localStorage + copy]
  Sent --> UI[FormStatusNotice]
  Mail --> UI
  Manual --> UI
```

Key properties:

- **One pipeline for all forms:** `useInquiryForm` + `submitInquiry` +
  `FormStatusNotice`.
- **No optimistic success:** only HTTP 2xx yields `sent`.
- **No data loss:** endpoint failures fall through to email or manual storage.
- **No fake delivery language:** the UI says “nothing has been sent yet” for
  email and “not transmitted” for local storage.
- **Anti-spam:** hidden honeypot is checked before validation; bots that fill it
  receive a neutral status without any claim of delivery.

Payload contract:

```json
{
  "kind": "membership",
  "subject": "Membership enquiry",
  "fields": { "Full name": "…", "Email address": "…" },
  "message": "Human-readable transcript with reference",
  "submittedAt": "2026-12-12T10:00:00.000Z",
  "page": "https://…/membership"
}
```

The `message` field means simple endpoints (Formspree, email gateways) work
without mapping each form field.

---

## 10. SEO architecture

- **Static shell:** `index.html` contains base description, Open Graph, Twitter
  cards, icons, manifest and `MusicGroup` JSON-LD.
- **Per route:** `useDocumentMeta` sets title, description, robots, canonical,
  Open Graph and Twitter tags.
- **Build output:** `scripts/postbuild.mjs` writes a shell copy for every known
  route (`dist/about/index.html`, …) so direct visits return HTTP 200, plus
  `404.html` for unknown paths, `sitemap.xml` (with the configured host) and the
  sitemap URL in `robots.txt`.
- **Social image:** `public/og-image.jpg`, 1200×630, generated from a real choir
  photograph and the brand type.
- **No server rendering:** social crawlers that do not execute JavaScript still
  receive the base tags; per-route metadata is best-effort for crawlers that do.
  This is an accepted trade-off of static hosting (ADR-0001).

---

## 11. Accessibility architecture

| Concern         | Implementation                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Skip navigation | First focusable element in `SiteLayout`                                                        |
| Landmarks       | `header`, `nav[aria-label]`, `main#main`, `footer`, `address`                                  |
| Active page     | React Router adds `aria-current="page"`                                                        |
| Mobile menu     | `aria-expanded`, `aria-controls`, Escape, focus move and return, scroll lock                   |
| Forms           | Explicit `label htmlFor`, `aria-invalid`, `aria-describedby`, error text, focus-first-error    |
| Status messages | `role="status"` / `role="alert"` via `Notice`                                                  |
| Gallery         | Dialog semantics, focus trap, Escape, arrow keys, focus restoration, scroll lock               |
| Music library   | Labelled search input, `role="status"` result count, native audio controls, labelled PDF links |
| Video gallery   | Native controls, labelled `<video>`, no autoplay, visible no-caption note                      |
| Motion          | CSS transitions plus `prefers-reduced-motion`; `Reveal` renders immediately when reduced       |
| Images          | Decorative images use empty alt; informative images use descriptive alt (no member names)      |
| Contrast        | Navy/gold/ivory palette chosen for AA body text; gold-700 on ivory for small accent text       |
| Touch           | Buttons use generous padding; mobile nav rows are full-width                                   |

---

## 12. Performance architecture

- **Self-hosted fonts:** Fontsource CSS imported in `main.tsx`; no Google Fonts
  connection.
- **Self-hosted WebP images:** 23 files, ~4.7 MB total (separate gallery images
  are lazy-loaded; hero is ~459 KB).
- **Self-hosted media:** 166 song/anthem PDFs (167 MiB), 3 MP4 clips (23 MiB),
  2 MP3s (4.5 MiB). Nothing is fetched until the visitor opens a PDF, plays a
  video or starts the audio; videos use `preload="metadata"` and posters. The
  build does not bundle these files into the JS/CSS.
- **No animation library:** `Reveal` uses CSS and IntersectionObserver; menu and
  lightbox use CSS keyframes. This removes framer-motion from the bundle.
- **Route-level code splitting:** not implemented; the whole site is small and
  navigation is instant. If the gallery grows, lazy-load the lightbox.
- **Lazy images:** all below-the-fold images use `loading="lazy"` and
  `decoding="async"`; only hero images are eager.
- **Pagination:** the music library renders 24 PDF cards at a time to keep the
  initial DOM small; the full 166-entry metadata list is compiled in.
- **CSS splitting:** Vite emits a single CSS file for this size of app.
- **No runtime data fetch:** content is bundled, so there is no API waterfall.

`vite.config.ts` targets `es2022` and enables CSS code splitting.

---

## 13. Build, CI and deployment

### Local

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # typecheck + Vite build + postbuild
npm run preview    # http://localhost:4173
```

### CI (`ci.yml`)

On push and pull request:

1. `npm ci`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run test`
5. `npm run build`

### Deploy (`deploy.yml`)

On push to `main` or manual dispatch:

1. Build with `GITHUB_ACTIONS=true` so the base path becomes `/safac-website/`.
2. Upload `dist/` as a Pages artifact.
3. Deploy with the official Pages actions.

### SPA fallback

`postbuild.mjs` copies `dist/index.html` into a directory per route
(`dist/about/index.html`, `dist/membership/index.html`, …) so direct visits
return HTTP 200, and to `dist/404.html` for unknown paths. React Router renders
the page named by the pathname, so `/about`, `/membership#alumni` and shared links
work on GitHub Pages.

See `docs/DEPLOYMENT.md` for setup, custom domain and form backend details.

---

## 14. Error handling

- **Render errors:** `ErrorBoundary` catches and shows a branded recovery screen
  with reload and home actions.
- **Unknown routes:** `NotFoundPage` with `noindex`.
- **Missing config:** `null` values flow to placeholders; no undefined rendering.
- **Form failures:** explicit error status with copyable text; never a false
  success.
- **Image failures:** alt text or decorative empty alt remains; layout uses
  aspect ratios so content does not collapse.

---

## 15. Testing strategy

| Level         | Scope                                                                               | Tool                         |
| ------------- | ----------------------------------------------------------------------------------- | ---------------------------- |
| Unit          | Validation, date filtering, serialisation, reference format, song search/formatting | Vitest                       |
| Static        | Types, lint, formatting                                                             | TypeScript, ESLint, Prettier |
| Build         | Production build, postbuild files                                                   | Vite, Node script            |
| Manual        | Keyboard, responsive, forms in three modes, deep links                              | `docs/TESTING.md`            |
| Accessibility | Landmarks, contrast, focus, reduced motion                                          | Axe/Lighthouse + manual      |

There are no end-to-end browser tests in v1. The interaction surface is small;
manual scripts cover the high-risk areas (menu, gallery, forms). ADR-0001 records
the trade-off.

---

## 16. Extension guides

### Add an event

1. Add an object to `EVENTS` in `src/content/events.ts` with an ISO date.
2. Add a photo reference only if needed; otherwise the featured image is reused.
3. Run `npm run test` and `npm run build`.
4. Verify Home and Events show it; past dates disappear from upcoming.

### Add a gallery photo

1. Keep the raw original in `media-source/` (gitignored); confirm consent.
2. Export an optimised WebP into `src/assets/images/`.
3. Add it to `IMG` in `src/content/images.ts` with descriptive alt text (no
   member names).
4. Add an entry to `PHOTOS` in `src/content/gallery.ts`.
5. Add a category if necessary to `GALLERY_CATEGORIES`.
6. Record the source in `docs/media-manifest.md`.

### Add or replace media

- **Song PDF:** publish to `public/media/songs/`, add metadata to `SONGS` in
  `src/content/songs.ts`, keep entries sorted A–Z, and verify pages with
  `pdfinfo`. Exclude private/unrelated files and exact duplicates.
- **Video:** encode H.264/AAC MP4 960×540 `+faststart`, add a WebP poster, update
  `VIDEOS` in `src/content/videos.ts`. Keep `preload="metadata"`, native controls
  and no autoplay. Do not claim captions if no transcript exists.
- **Audio:** place the MP3 in `public/media/audio/` and update `AUDIO_TRACK` or
  `ANTHEM` in `src/content/songs.ts` (title, path, duration); add credits only
  when supplied.
- Run `npm run test` and `npm run build`; confirm the new files exist in `dist/`.

### Add a page

1. Create `src/pages/YourPage.tsx` with `useDocumentMeta`.
2. Add a `<Route>` in `App.tsx`.
3. Add it to `NAV` only if it belongs in the main navigation.
4. Add it to the sitemap array in `scripts/postbuild.mjs`.
5. Document the page in `docs/SRS.md` and `docs/CONTENT.md`.

### Change contact details

Prefer environment variables over editing code. Set `VITE_CONTACT_EMAIL`,
`VITE_CONTACT_PHONE`, `VITE_WHATSAPP_NUMBER` and social URLs in the deployment
environment. No rebuild of source is needed, but a redeploy is.

---

## 17. Known limitations and technical debt

- **No per-route prerendering.** Social crawlers that ignore JS see the base
  metadata. Acceptable for v1; Astro or a prerender step would fix it.
- **No CMS.** Content edits require a code change and redeploy.
- **No event detail routes.** Events are list items only.
- **No end-to-end tests.** Manual QA scripts are the safety net.
- **Contact channels absent by default.** The site is a preview until the choir
  supplies them; this is documented as a launch blocker.
- **Media provenance and consent.** Photos/videos/audio/PDFs were supplied by the
  choir; written consent from identifiable members and third-party rights
  confirmation are still recommended (and excluded media stays excluded).
- **Video captions/transcripts.** The three clips have sound and no captions
  because no transcript was supplied.
- **Large media payload in Git.** 166 song/anthem PDFs (~167 MiB) and
  video/audio are versioned in the repository; Git history will grow if many
  more large files are added. Use external/object hosting if the library expands
  substantially.
- **PDF titles** derive from supplied filenames; a few have version suffixes or
  non-standard capitalisation. Only visible facts are shown.
- **No analytics.** The choir cannot see traffic; adding it requires a privacy
  review.
