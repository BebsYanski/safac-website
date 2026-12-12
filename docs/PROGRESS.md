# Progress and Handover

**Project:** SAFAC website — St. Francis of Assisi Choir, Buea Town  
**Status:** Live preview · content-complete · **not yet contact-complete**  
**Last updated:** 12 December 2026  
**Repository:** <https://github.com/BebsYanski/safac-website>  
**Live site:** <https://bebsyanski.github.io/safac-website/>  
**Latest commit at time of writing:** `ac3c9f7`  
**Deployment:** GitHub Pages, successful; deep links return HTTP 200

This document records exactly what has been built, what has been verified, what
remains, and what the choir must supply — pictures, video, audio, documents,
text and decisions — before the site can be promoted as the official public
presence of SAFAC.

---

## 1. Status at a glance

| Area                                          | Status                                                         |
| --------------------------------------------- | -------------------------------------------------------------- |
| Design and engineering                        | Complete                                                       |
| All public pages and routes                   | Complete                                                       |
| Constitution publication and summaries        | Complete                                                       |
| Documentation (SRS, architecture, ADRs, etc.) | Complete                                                       |
| Automated tests and CI                        | Complete                                                       |
| GitHub Pages deployment                       | Complete and verified                                          |
| Contact channels (email, phone, WhatsApp)     | **Waiting for the choir**                                      |
| Form delivery endpoint                        | **Waiting for the choir**                                      |
| Official emblem / logo                        | **Waiting for the choir**                                      |
| Official photographs                          | **Waiting for the choir** — current images are AI placeholders |
| Event dates                                   | **Waiting for the choir** — events list is intentionally empty |
| Officer names / founding year / history       | **Waiting for the choir** — intentionally omitted              |
| Video and audio                               | **Not built** — no media supplied yet; placeholders only       |
| French translation                            | Not in v1 — could be added later                               |
| Custom domain                                 | Not configured — `github.io` URL currently                     |

---

## 2. What has been done

### 2.1 Audit and clean-up

- Audited the original Magic Patterns export: hashed screen folders, separate
  HTML entry points, `.canvas` files and `__mp-*` preview shims.
- Removed the prototype scaffolding and rebuilt the site as one React
  application.
- Downloaded and converted all nine design images to WebP in
  `src/assets/images/`.
- Read the full SAFAC Constitution PDF, extracted its text, and checked every
  factual claim on the site against it.
- Recorded every finding and correction in `docs/AUDIT.md`.

### 2.2 Application

- React 18, TypeScript 5.9 (strict), Vite 8, React Router 6, Tailwind CSS 4.
- One shared layout: skip link, sticky header, desktop and mobile navigation,
  footer, scroll manager, error boundary.
- Nine routes plus a branded 404:
  `/`, `/about`, `/ministry`, `/membership`, `/events`, `/invite`, `/contact`,
  `/constitution`, `/privacy`.
- Responsive from 320 px upward, with a mobile menu that traps nothing it should
  not, closes on Escape and navigation, locks background scroll, and returns
  focus to its trigger.
- Self-hosted fonts (Cormorant Garamond + Inter via Fontsource). No Google Fonts
  request.
- Self-hosted WebP imagery. No image CDN.
- CSS transitions plus an IntersectionObserver reveal instead of `framer-motion`.
- Per-route title, description, canonical, Open Graph and Twitter metadata.
- Organization/MusicGroup structured data, favicon, PNG app icons, web manifest
  and a 1200×630 social image.

### 2.3 Pages and features

| Page                 | Delivered                                                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**             | Hero, motto, welcome, four identity threads, five constitutional aims, six activity tiles, rehearsal card, event preview, gallery preview, final call to action            |
| **About**            | Identity table, mission, vision (labelled editorial), eight values, governance facts, eleven Executive Committee offices with duties, motto and salutation, parish section |
| **Our Ministry**     | Six ministries with anchor navigation, explanations, supporting points, rehearsal schedule and caveat                                                                      |
| **Membership**       | Regular/distant/alumni categories, fees, alumni benefits and conditions, six benefits, five-step joining process, commitments, six FAQs, inquiry form                      |
| **Events & Gallery** | Featured event area, upcoming list with honest empty state, seven-category filterable gallery, keyboard-accessible lightbox, three video placeholder tiles                 |
| **Invite SAFAC**     | Five occasion types, fee range and determining factors, transport condition, free member/patron occasions, four-step process, invitation form                              |
| **Contact**          | WhatsApp card, phone/email/social rows with placeholders, rehearsal schedule, contact form, map embed or search-link fallback, salutation                                  |
| **Constitution**     | Six key facts, PDF download/open, all 22 articles with summaries, authoritative-text disclaimer                                                                            |
| **Privacy**          | Plain-language notice describing each form mode, storage, cookies, third parties and user choices                                                                          |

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
- Decorative images use empty alt text; informative images have descriptive alt.
- `prefers-reduced-motion` removes entrance and fade animations.
- Dark/light palette chosen for WCAG AA body contrast.

### 2.8 Performance and security

- No runtime third-party font, image, analytics or script requests.
- Production output at last build: **~94.8 KB gzipped JS**, **~10.9 KB gzipped
  CSS**, **~1.1 MB total WebP imagery**.
- No secrets in the client; only public `VITE_*` configuration.
- No `dangerouslySetInnerHTML`.
- External links use `rel="noreferrer noopener"`.
- Honeypot plus validation to reduce automated form abuse.
- Dependabot configured for npm and GitHub Actions.

### 2.9 Testing and automation

- **21 Vitest tests** across three files:
  - `src/lib/validation.test.ts` — email, phone, local dates, required,
    minimum length, error ordering.
  - `src/lib/events.test.ts` — sorting without mutation, upcoming/past
    filtering, noon parsing, en-GB formatting, day/month badge.
  - `src/lib/submitInquiry.test.ts` — reference format, transcript header,
    field order, empty-field omission.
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

- All nine routes render with a unique title and a single `h1`.
- Unknown route renders the branded 404 with `noindex, nofollow`.
- `/membership#alumni` returns **200** on the deployed host and scrolls to the
  alumni card.
- Mobile menu opens, locks scroll, and closes on Escape with focus returned.
- Gallery filter, lightbox open, arrow navigation, Escape close and
  illustrative-image disclosure all work.
- Empty membership form shows errors, focuses the first invalid field, and makes
  no delivery claim.
- 320 px viewport has no horizontal scroll.
- No console errors or failed asset requests on the tested routes.

### 2.11 Documentation

| Document                | Contents                                                           |
| ----------------------- | ------------------------------------------------------------------ |
| `docs/SRS.md`           | Full requirements specification, traceability, acceptance criteria |
| `docs/ARCHITECTURE.md`  | System design, data flow, component taxonomy, extension guides     |
| `docs/DESIGN_SYSTEM.md` | Colour, typography, layout, motion, components, voice              |
| `docs/AUDIT.md`         | What the export contained and every factual correction             |
| `docs/CONTENT.md`       | Content sources, editorial rules, placeholder register             |
| `docs/DEPLOYMENT.md`    | Hosting, configuration, form backends, custom domain, rollback     |
| `docs/TESTING.md`       | Automated tests and thirteen manual QA scripts                     |
| `docs/SECURITY.md`      | Threat model, disclosure, hardening headers                        |
| `docs/CONTRIBUTING.md`  | Workflow, standards, review checklist                              |
| `docs/adr/`             | Eight Architecture Decision Records (0001–0008)                    |
| `README.md`             | Project overview, quick start, configuration, documentation index  |
| `CHANGELOG.md`          | Version 1.0.0 entry                                                |
| `LICENSE`, `NOTICE.md`  | MIT for code; SAFAC material and illustrative imagery reserved     |

### 2.12 Repository and deployment

- Public repository created under `BebsYanski/safac-website`.
- Three commits on `main`:
  1. `dd17ce0` — initial production build.
  2. `ab5dd5a` — per-route static shells for 200 deep links.
  3. `ac3c9f7` — CI and deploy badges.
- GitHub Pages enabled with **Source: GitHub Actions**.
- Latest deploy: successful.
- Repository description, homepage URL and topics configured.

---

## 3. What remains

### 3.1 Launch blockers — required from the choir

These are the items without which the site should not be promoted as an official
contact channel.

| #   | Item                                                  | Why it blocks launch                                               | Current state                                          |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| B-1 | Confirmed **email address**                           | Contact page and email fallback are empty                          | Placeholder “to be added”                              |
| B-2 | Confirmed **phone / WhatsApp number**                 | Quickest contact route is missing                                  | WhatsApp card explains that no number is connected     |
| B-3 | **Form delivery decision** (endpoint or email)        | Without it, forms only save on the visitor’s device                | Manual fallback active                                 |
| B-4 | **Official emblem / logo**                            | The header currently uses a generated monogram                     | Monogram placeholder                                   |
| B-5 | **Official photographs with permission**              | Current images are AI-generated placeholders, not SAFAC            | Nine illustrative WebP files                           |
| B-6 | **Approval to publish the Constitution**              | PDF and summaries are already public                               | Published; written confirmation still desirable        |
| B-7 | **Event dates, or confirmation that none are public** | Events page is intentionally empty                                 | Empty, honest state                                    |
| B-8 | **Named data-protection contact**                     | Privacy notice tells visitors where to request correction/deletion | Points to the contact page, which is not yet connected |

### 3.2 Recommended before promotion — from the choir

| #   | Item                                                                  | Benefit                                               |
| --- | --------------------------------------------------------------------- | ----------------------------------------------------- |
| R-1 | Social profile URLs (Facebook, YouTube, Instagram)                    | Replaces three dashed placeholders                    |
| R-2 | Parish map embed URL or exact coordinates                             | Replaces the Google Maps search fallback              |
| R-3 | Founding year and a short verified history                            | Allows a real “Our story” section instead of omission |
| R-4 | Current officer names, with consent                                   | Allows the governance section to name the committee   |
| R-5 | Mass schedule and which Masses the choir sings                        | Helps visitors find the choir                         |
| R-6 | Patron feast date and how it is celebrated                            | Enriches identity and events                          |
| R-7 | Confirmation of the official name, parish, town, motto and salutation | Removes any doubt about identity details              |
| R-8 | Language decision (English only, or English + French)                 | Determines whether translation work is scheduled      |

### 3.3 Optional enrichment — from the choir

- Video recordings of the choir.
- Audio recordings for a “Hear the choir” player.
- Historical photographs, posters, programmes and press features for a history
  or archive section.
- Official registration/membership form as a downloadable PDF.
- Choir profile or biography document.
- Testimonials from members, parishioners or families the choir has served —
  only with written consent.
- Custom domain name (e.g. `safac.cm` or similar).

### 3.4 Engineering follow-ups — no choir action required unless requested

| #   | Task                                                        | Notes                                                                                                            |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| E-1 | Review and merge four open Dependabot PRs                   | npm minor/patch group, setup-node, configure-pages, deploy-pages                                                 |
| E-2 | Add video support                                           | Needs the choir’s videos and a hosting/privacy decision                                                          |
| E-3 | Add an audio player                                         | New feature; needs recordings, credits and rights                                                                |
| E-4 | Event detail pages and an `.ics` calendar feed              | Useful once real dates exist                                                                                     |
| E-5 | Per-route prerendering for social crawlers                  | Current metadata is set client-side; static shells fix status codes but not per-page OG tags for non-JS crawlers |
| E-6 | French translation and language switcher                    | Only if the choir wants it                                                                                       |
| E-7 | Privacy-respecting analytics                                | Only with a written decision; currently none                                                                     |
| E-8 | End-to-end browser tests and automated accessibility checks | Worth adding if the site grows accounts, payments or a CMS                                                       |
| E-9 | CMS or GitHub-based editor for non-technical updates        | Only if content editing becomes a burden                                                                         |

### 3.5 Known limitations

- **Illustrative imagery**: every photograph currently shown is AI-generated and
  labelled as such. It must not be presented as a record of SAFAC.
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
everything at once. The **minimum launch package** is B-1 to B-5 plus B-3; §4.9
lists it separately.

### 4.1 Contact details and technical decisions

Please provide or decide:

| Item                      | What to send                                                                   | Where it is used                                    |
| ------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------- |
| **Email**                 | The address that should receive website inquiries                              | Contact page, email fallback, privacy requests      |
| **Phone**                 | Public phone number, with country code                                         | Contact page                                        |
| **WhatsApp**              | International number, digits only (e.g. `2376XXXXXXXX`)                        | Contact card, form fallbacks                        |
| **Inquiry inbox owner**   | Who monitors the inbox and how quickly                                         | Operational, not displayed                          |
| **Form provider**         | Formspree, Basin, your own function, or “email only”                           | `VITE_FORM_ENDPOINT`                                |
| **Form provider account** | Create it under the choir’s ownership, not a volunteer’s personal account      | So the choir retains control                        |
| **Data retention**        | How long inquiry messages should be kept                                       | Privacy notice and provider settings                |
| **Map**                   | Google Maps embed URL, or exact address/coordinates                            | Contact page                                        |
| **Facebook URL**          | Full profile/page URL                                                          | Contact page, footer                                |
| **YouTube URL**           | Channel or playlist URL                                                        | Contact page, footer                                |
| **Instagram URL**         | Full profile URL                                                               | Contact page, footer                                |
| **Custom domain**         | Domain name, if you own one                                                    | Canonical URLs, OG tags, sitemap                    |
| **GitHub ownership**      | Should the repository stay under `BebsYanski` or move to a choir organisation? | Long-term maintenance and access                    |
| **Maintainer access**     | Who should have admin/write access                                             | Continuity if the current maintainer is unavailable |

**How configuration is applied:** these values are build-time variables. They are
entered under **GitHub → Settings → Secrets and variables → Actions →
Variables** (not secrets), and the deploy workflow passes them into the build.
The names are listed in `.env.example` and `docs/DEPLOYMENT.md` §3.

### 4.2 Brand assets

| Asset                   | Format                                                           | Notes                                                                                  |
| ----------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Official emblem / logo  | **SVG preferred**, or PNG with transparency at 1024 px or larger | Full-colour version for the header                                                     |
| Monochrome logo         | SVG or PNG                                                       | For dark backgrounds and favicons                                                      |
| Logo mark only          | SVG/PNG                                                          | For the 32 px favicon and app icons                                                    |
| Brand guidelines        | PDF, if they exist                                               | Colours, type, clear space, misuse rules                                               |
| Official letterhead     | PDF, optional                                                    | Useful for downloadable forms, not necessarily the website                             |
| Confirmation of colours | Hex values, optional                                             | Current palette is navy `#08122a`, gold `#c49a3f`, ivory `#fdfbf6`; confirm or correct |

If no vector logo exists, send the highest-resolution original available. Do not
send a screenshot of the logo.

### 4.3 Photographs

The nine current images are placeholders. Please supply official photographs
that the choir owns or has written permission to publish.

**Technical specifications (recommended)**

- **Formats:** original JPEG or PNG; TIFF/HEIC also acceptable. Do not send
  WhatsApp-compressed copies if originals exist.
- **Resolution:** at least **2000 px on the long edge**; hero image at least
  **2400 × 1350**.
- **Orientation:** mix of landscape and portrait, as listed below.
- **Editing:** natural colour, no heavy filters, no text overlays, no watermarks.
- **Naming:** `YYYY-MM-DD_event_short-description_photographer.jpg`.
- **Captions:** one line per photo — event, place, date, and people if they
  consent to being named.
- **Credit:** photographer’s name and permission to credit or not credit them.

**Shot list by placement**

| Placement            | Orientation           | Minimum size      | Subject guidance                                                               |
| -------------------- | --------------------- | ----------------- | ------------------------------------------------------------------------------ |
| Home hero            | Wide landscape, 16:9  | 2400 × 1350       | Choir singing at Mass or in full formation; space on the left for the headline |
| Home / About welcome | Portrait, 4:5         | 1600 × 2000       | Candid rehearsal or choir at prayer; natural window light                      |
| Celebration tile     | Landscape, 4:3        | 2000 × 1500       | Thanksgiving, jubilee or parish celebration                                    |
| Performance tile     | Landscape, 4:3        | 2000 × 1500       | Concert or sacred-music evening                                                |
| Rehearsal tile       | Landscape, 4:3        | 2000 × 1500       | Sectional rehearsal, conductor, music stands                                   |
| Fellowship tile      | Landscape, 4:3        | 2000 × 1500       | Shared meal, social gathering, choir family                                    |
| Outreach tile        | Landscape, 4:3        | 2000 × 1500       | Visits, works of mercy, community service                                      |
| Retreat tile         | Landscape or portrait | 2000 px long edge | Recollection, prayer, spiritual activity                                       |
| Liturgical detail    | Portrait, 4:5         | 1600 × 2000       | Candles, altar, hymnal, hands — no identifiable faces needed                   |
| Gallery              | Mixed                 | 2000 px long edge | **12–24 additional images** across the seven categories                        |

**Gallery categories** (existing): Liturgical Celebrations · Choir Performances ·
Rehearsals · Retreats & Spiritual Activities · Social Events · Community
Outreach · Anniversaries & Special Celebrations.

**Consent and rights**

- Written permission from the photographer or copyright holder.
- Consent from identifiable adults; **guardian consent for anyone under 18**.
- No photographs from other parishes, funerals or families unless those people
  have agreed to publication.
- Avoid images of grieving families, the sick or minors where consent is unclear.
- If a photo must be removed later, tell the maintainer and it will be replaced.

### 4.4 Video

There is currently **no video player** — only three labelled placeholder tiles.
To build one, choose one of these routes:

**Option A — self-hosted files (recommended for privacy)**

- 3–6 clips, **MP4 / H.264**, 1080p, 20–90 seconds each.
- File size ideally under 50 MB per clip.
- No copyrighted background music unless licensed.
- Captions or a transcript for spoken content.
- Titles, event, date, and consent for identifiable people.

**Option B — YouTube (or similar)**

- Send the channel or unlisted video URLs.
- Confirm you are happy for a click-to-load embed, which contacts YouTube only
  after the visitor chooses to play.
- Provide titles and descriptions.

**What I need**

- The files or links.
- A decision: self-hosted, YouTube, or both.
- Permission from performers and rights holders.
- Thumbnail images, if you want custom covers.

**Where it will appear:** the “Hear the choir” section on Events & Gallery, and
optionally the home page.

### 4.5 Audio

No audio player exists yet. If the choir wants one, please supply:

- **3–10 recordings**, MP3 at 192–320 kbps or WAV, 44.1/48 kHz.
- **Title**, composer/arranger, and whether it is a live recording.
- **Event and date** (e.g. “Christmas Vigil Mass, 24 December 2026”).
- **Performers/soloists** to credit, with their consent.
- **Rights confirmation**: the choir must own the recording and have permission
  for the composition and any texts used.
- **Decision on hosting**: files in the repository, object storage, or an
  external player. Large audio should not be committed directly to git.

**Where it will appear:** a new “Listen” section, built only after the assets and
rights are confirmed.

### 4.6 Documents

Please send the current, final versions:

| Document                                       | Purpose                                                                       | Format                        |
| ---------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------- |
| **SAFAC Constitution**                         | Authoritative PDF already published; confirm this is the current adopted text | Text-based PDF                |
| Any **amendments** since the published version | Keep summaries accurate                                                       | PDF/DOCX                      |
| **Registration / membership form**             | Optional download for prospective members                                     | PDF                           |
| **Choir profile / biography**                  | Source for a verified history section                                         | PDF/DOCX                      |
| **Rules or policies** beyond the Constitution  | Only if they should be public                                                 | PDF/DOCX                      |
| **Event programmes, posters, flyers**          | History/archive section, if wanted                                            | PDF or high-resolution images |
| **Press articles or features**                 | Media/archive section, if wanted                                              | PDF or links                  |
| **Parish approval letter**                     | If the parish requires written approval for the website                       | PDF                           |
| **Photo/video consent forms**                  | Evidence of permission                                                        | PDF or signed forms           |
| **Brand guidelines**                           | Consistency                                                                   | PDF                           |
| **Historical timeline or key dates**           | “Our story” section                                                           | DOCX or plain text            |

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

If the full list is overwhelming, these items unblock a credible launch:

1. **Logo** (SVG or high-resolution PNG).
2. **Email address** and/or **WhatsApp number**.
3. **Form decision**: endpoint URL or “use email only”.
4. **Six photographs**: hero, rehearsal, performance, celebration, fellowship,
   outreach — with permission.
5. **Event dates**, or a clear “no public events yet”.
6. **Confirmation** that the Constitution may remain published.
7. **One named person** responsible for answering inquiries.

Everything else can follow after launch.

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

1. I review formats, permissions and sizes; anything unclear is queried before
   publication.
2. Photos are cropped to the placements, converted to WebP, and given alt text.
3. Captions and gallery categories are updated in `src/content/gallery.ts`.
4. Illustrative-image disclosures are removed **only when no placeholder image
   remains**; `NOTICE.md` and `docs/CONTENT.md` are updated at the same time.
5. Events, officers and history are added to the typed content modules.
6. Video/audio players are built if media and hosting decisions are supplied.
7. Contact variables and the form endpoint are configured in GitHub.
8. The full check suite runs; the site is redeployed and verified on the live
   URL.
9. This progress document and `docs/CONTENT.md` are updated with what is now
   real and what is still missing.

---

## 5. Launch checklist

| #   | Task                                                   | Owner                  | Status         |
| --- | ------------------------------------------------------ | ---------------------- | -------------- |
| 1   | Code, pages, tests, CI and deployment                  | Maintainer             | Done           |
| 2   | Constitution published and summarised                  | Maintainer             | Done           |
| 3   | Privacy notice written                                 | Maintainer             | Done           |
| 4   | Official logo supplied and installed                   | **Choir**              | Waiting        |
| 5   | Email / phone / WhatsApp supplied and configured       | **Choir**              | Waiting        |
| 6   | Form endpoint created and configured                   | **Choir + maintainer** | Waiting        |
| 7   | Official photographs supplied, optimised and installed | **Choir + maintainer** | Waiting        |
| 8   | Illustrative disclosures removed after replacement     | Maintainer             | Pending assets |
| 9   | Event calendar supplied and published                  | **Choir**              | Waiting        |
| 10  | Officer names/history approved (optional)              | **Choir**              | Waiting        |
| 11  | Video/audio supplied and players built (optional)      | **Choir + maintainer** | Not started    |
| 12  | Domain configured (optional)                           | **Choir + maintainer** | Not started    |
| 13  | Final launch QA on the live URL                        | Maintainer             | After 4–8      |
| 14  | Promote the site (parish bulletin, social media)       | **Choir**              | After launch   |

---

## 6. Decisions needed from you

Please answer these directly; each has a default if you have no preference:

1. **Contact channels:** What email, phone and WhatsApp number may be published?
2. **Forms:** Do you want a form service (Formspree/Basin), your own endpoint, or
   email only?
3. **Inbox owner:** Who will monitor and answer inquiries, and within what time?
4. **Photographs:** Do you have official photos, and who can grant permission?
5. **Logo:** Do you have an official vector logo?
6. **Events:** Are there any dates to announce now?
7. **Officers:** Should current officer names be published?
8. **History:** Should the founding year and history be published? If so, send
   the verified text.
9. **Media:** Do you want video and/or audio sections? If so, which hosting route?
10. **Language:** English only, or English and French?
11. **Domain:** Do you own or want a custom domain?
12. **Ownership:** Should the GitHub repository remain with `BebsYanski` or move
    to a choir-controlled organisation?
13. **Analytics:** Do you want privacy-respecting traffic statistics, or none?
    Default: none.

---

## 7. Current file and content map

| Area                                       | Location                                      |
| ------------------------------------------ | --------------------------------------------- |
| Site configuration, fees, contact env vars | `src/content/site.ts`                         |
| Images and alt text                        | `src/content/images.ts`, `src/assets/images/` |
| Gallery categories and captions            | `src/content/gallery.ts`                      |
| Events (currently empty)                   | `src/content/events.ts`                       |
| Membership content and FAQs                | `src/content/membership.ts`                   |
| Invitation content                         | `src/content/invite.ts`                       |
| Ministries                                 | `src/content/ministry.ts`                     |
| Offices and duties                         | `src/content/officers.ts`                     |
| Constitution summaries and key facts       | `src/content/constitution.ts`                 |
| Placeholder register                       | `docs/CONTENT.md` §4                          |
| Asset and decision request                 | This document, §4                             |
| Deployment configuration                   | `docs/DEPLOYMENT.md`                          |
| Manual QA scripts                          | `docs/TESTING.md` §4                          |

---

_This document should be updated whenever an asset is received, a placeholder is
filled, or a launch blocker is cleared. The single source of truth for missing
content remains `docs/CONTENT.md` §4._
