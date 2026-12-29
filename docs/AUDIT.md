# Audit — Magic Patterns export → production site

**Date:** 12 December 2026 (updated 29 December 2026 for the media integration)
**Scope:** The supplied Magic Patterns export in the working directory, the
supplied Constitution PDF, the claims made by the exported pages, and the
supplied photo/video/audio/song collection.

This document records what was found, what was kept, what was rebuilt and what
was corrected. It is the evidence behind the constraints in `docs/SRS.md` §2.5.

---

## 1. What the export contained

| Item                 | Finding                                                         | Verdict                                                       |
| -------------------- | --------------------------------------------------------------- | ------------------------------------------------------------- |
| Structure            | Separate HTML entry points per screen, each with its own bundle | Replaced by one SPA shell and one route table                 |
| Screen folders       | Hashed directory names (for example `src/screens/AbC123/…`)     | Replaced by named pages under `src/pages/`                    |
| Canvas files         | `.canvas` design metadata mixed with application code           | Removed; design intent captured in `docs/DESIGN_SYSTEM.md`    |
| Magic Patterns shims | `__mp-*` globals and helper modules used for preview behaviour  | Removed; no runtime dependency on the design tool             |
| Styling              | Utility classes plus ad-hoc inline values                       | Rebuilt on Tailwind 4 `@theme` tokens                         |
| Fonts                | Loaded from a third-party font network                          | Self-hosted through Fontsource                                |
| Images               | Remote URLs / generated assets                                  | Downloaded, converted to WebP, stored in `src/assets/images/` |
| Motion               | `framer-motion` for entrances                                   | Replaced with CSS transitions and IntersectionObserver        |
| Navigation           | Full page loads between screens                                 | Client-side routing with active state and deep links          |
| Content              | Marketing copy with unverified facts                            | Audited against the Constitution and corrected                |

The export was a **design prototype**, not a deployable application: it had no
shared layout, no routing, no form behaviour and no build/deploy story.

---

## 2. What was kept

- **Visual language:** navy/gold/ivory palette, Cormorant Garamond headings,
  Inter body copy, generous spacing, restrained motion.
- **Page inventory:** Home, About, Ministry, Membership, Events & Gallery,
  Invite, Contact, plus Constitution and Privacy.
- **Voice:** warm, plain, first-person plural, Catholic and Cameroonian in
  register.
- **Imagery:** the nine generated images, retained as explicitly labelled
  illustrative placeholders.

Keeping the design while rebuilding the engineering is deliberate: the design was
approved by the choir, the implementation was not. See ADR-0001.

---

## 3. Factual corrections against the Constitution

The export and its copy were checked against
`public/documents/safac-constitution.pdf`. The following areas were corrected.

| Area            | Issue in the export                                    | Corrected position                                                                                           | Source               |
| --------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------- |
| Aims            | A condensed list that merged or dropped aims           | All **five** aims presented in substance                                                                     | Article III          |
| Membership fees | Fees presented as a single figure or the wrong amounts | New registration **500 FCFA**, yearly renewal **300 FCFA**, monthly dues **100 FCFA**                        | Article IV           |
| Alumni          | Alumni fee not distinguished from regular fees         | Alumni registration **5,000 FCFA**, non-voting, not eligible for office unless regular                       | Article IV           |
| Distant members | Participation expectation unspecified                  | At least **five activities per year**, plus financial obligations                                            | Article IV           |
| Joining process | Observation period omitted                             | Observation period of **at least one month** before registration                                             | Article IV           |
| Invitations     | A flat fee or “free” claim                             | **35,000 – 50,000 FCFA** for non-member events, set by the Executive Committee; member/patron occasions free | Articles XVIII–XIX   |
| Transport       | Not mentioned                                          | Transport is additional outside Buea Town / the Buea Deanery                                                 | Article XIX          |
| Rehearsals      | Times shown without conditions                         | Mondays **3:00 PM**, Saturdays **4:00 PM**, with the Article XXI caveat that times may change                | Article XXI          |
| Governance      | Terms and quorum absent or vague                       | Two-year terms, December elections, three General Assemblies per year, **60% quorum**                        | Articles V, VIII, IX |
| Officers        | Named individuals implied                              | Offices described by duty only; no names published without a verified list                                   | Articles VI–VII      |
| History         | Founding date and membership counts implied            | Removed; `SITE.founded` is `null` and no counts are shown                                                    | Not in sources       |

Every correction is also recorded in the content source map in
`docs/SRS.md` §12.3 and `docs/CONTENT.md`.

---

## 4. Engineering problems fixed

| Problem                      | Risk                                                 | Fix                                                      |
| ---------------------------- | ---------------------------------------------------- | -------------------------------------------------------- |
| No routing                   | Deep links, back button and sharing broken           | `BrowserRouter` with a shared layout and a 404 page      |
| Per-screen bundles           | Repeated header/footer, inconsistent state           | One shell, one bundle                                    |
| Third-party font/image hosts | Privacy leak, slow or blocked loads, offline failure | Self-hosted fonts and WebP imagery                       |
| Animation library            | ~40 KB+ of runtime for simple fades                  | CSS transitions + IntersectionObserver                   |
| No form handling             | Dead buttons or fake “message sent” claims           | Three-mode pipeline with honest status language          |
| No validation                | Empty or malformed inquiries                         | Shared validation layer with focus-first-error           |
| Hard-coded contact details   | Unverified data published as fact                    | Environment-driven values, explicit placeholders         |
| No SEO management            | One title for every screen                           | Per-route title, description, canonical, OG/Twitter      |
| No deployment path           | “Works on my machine”                                | Vite build, postbuild SPA fallback, Pages workflow       |
| Accessibility gaps           | Unlabelled icon buttons, no focus management         | Labelled controls, skip link, focus trap, reduced motion |
| Unlabelled AI imagery        | Visitors could believe the photos show SAFAC         | Persistent illustrative-image disclosures                |

---

## 5. Content decisions

- **Removed** membership statistics, founding year, officer names, testimonials
  and event dates that could not be verified. Nothing was invented to fill the
  gap; empty states and placeholders replace them.
- **Retained** the motto (Peace, Goodness, Fraternity), the salutation (“I will
  use my voice to praise the Lord”), the parish and town, and the ministry
  descriptions, which are consistent with the aims.
- **Added** a Constitution page summarising all 22 articles, because the
  document existed but was not represented on the site.
- **Added** a privacy notice describing the actual behaviour of the forms —
  including the fact that nothing is transmitted when no channel is configured.
- **Marked** the vision statement as an editorial reading, not constitutional
  wording.

The full placeholder register is in `docs/CONTENT.md` §4.

---

## 6. Assets

| Asset                 | Treatment                                                                  |
| --------------------- | -------------------------------------------------------------------------- |
| Nine design images    | Downloaded, converted to WebP, imported from `src/assets/images/`          |
| Constitution PDF      | Copied to `public/documents/` (published) and `docs/reference/` (internal) |
| Favicon and app icons | Generated from the brand palette as SVG + PNG                              |
| Social image          | 1200×630 JPEG built from the hero and brand type                           |
| Fonts                 | `@fontsource/inter`, `@fontsource/cormorant-garamond`                      |
| `robots.txt`          | Written in `public/`, sitemap URL injected at build time                   |
| `sitemap.xml`         | Generated by `scripts/postbuild.mjs` from the route table                  |

No binary asset is loaded from a third-party host at runtime.

---

## 7. What still requires the choir

These are launch blockers, not engineering gaps:

1. Official emblem (`VITE_LOGO_URL`).
2. Confirmed email, phone and WhatsApp number.
3. Social profile URLs.
4. Parish map embed URL.
5. A form endpoint or a decision to rely on email.
6. Official photographs and permission to publish them.
7. Confirmed event dates, if any are to be announced.
8. A verified list of current officers, if names are to be published.

Until 1–6 are supplied, the site is a complete, honest **preview**: it reads and
navigates correctly, but it does not present itself as a verified contact channel
and it labels its imagery as illustrative.

---

## Addendum — 29 December 2026 media integration

The nine AI-generated illustrative images and their disclosures recorded above
were removed after the choir supplied real photographs, videos, an audio
recording, a sheet-music image and a song PDF collection. There is no AI
illustrative imagery left on the site.

- **Photographs:** 23 optimised WebP files (22 gallery photos across four
  categories plus a dedicated hero) and a new OG image built from a real choir
  photograph. Captions and alt text describe only visible content and do not
  name members.
- **Videos:** three self-hosted H.264/AAC MP4 excerpts with WebP posters on
  Events & Gallery, with native controls, `preload="metadata"`, no autoplay and
  a note that no transcript/captions were supplied.
- **Music Library (`/music`):** featured `We See God's love in All we Do`
  (`SAFAC Buea Anthem`) with its supplied MP3 recording and two-page sheet PDF;
  an audio player for `Seigneur de la Danse`, the `I Believe in God` sheet-music
  image, a link to the 10th-anniversary YouTube playlist and a searchable A–Z
  catalogue of 166 deduplicated song/anthem PDFs with pagination and file
  metadata.
- **Official emblem and social profiles:** the supplied choir JPEG was converted
  to a transparent WebP emblem (`src/assets/images/safac-emblem.webp`) used in
  the header, footer, About and 404 pages. YouTube (`@SAFACBueatown`) and TikTok
  (`@safac101`) are linked from the footer and Contact page; Facebook and
  Instagram remain honest placeholders.
- **Curation:** raw uploads moved to gitignored `media-source/`; private,
  unrelated or non-PDF files and the unverified Doctor Wantim Mabel clips were
  excluded. Provenance is recorded in `docs/media-manifest.md` and
  `docs/CONTENT.md` §7.
- **Still pending from the choir:** email/phone/WhatsApp contact channels,
  Facebook/Instagram profile URLs, form endpoint, verified event dates/officers,
  and written consent/rights confirmation for published media. The site remains
  an honest preview and does not claim to be contact-complete.
