# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Music Library** (`/music`, linked from the header, footer and home page):
  featured **SAFAC Buea Anthem** (`We See God's love in All we Do`) with its
  supplied 3:07 MP3 recording and two-page sheet-music PDF; searchable A–Z
  catalogue of 166 deduplicated sheet-music and songbook PDFs with live result
  count, paginated display and accessible file links; an audio player for
  `Seigneur de la Danse` (1:47); and the `I Believe in God` sheet-music image by
  Tony Dieme (Key E).
- **Video gallery** on Events & Gallery with three click-to-play excerpts from
  the Christmas uniform launch footage (H.264/AAC MP4, 960×540, faststart, WebP
  posters, native controls, metadata-only preload, no autoplay).
- **Real photo library**: 23 optimised WebP photographs from the supplied media,
  including 22 gallery photos across four categories (Christmas Uniform Launch,
  Anniversary Celebration, Choir & Church, Greetings), a new hero image and a
  social sharing image built from a real choir photograph.
- `src/content/songs.ts`, `src/content/videos.ts`, `src/lib/media.ts` and 7
  Vitest unit tests for song search/filtering and media formatting.
- ADR-0009 recording the self-hosted media strategy and curation rules.
- `docs/CONTENT.md` §7: media curation record, including private/unrelated
  document exclusions, duplicate removal and the withheld Talk with Doctor
  Wantim Mabel clips.
- **Official choir emblem** supplied and integrated: `src/assets/images/safac-emblem.webp`
  (323×269, transparent outside the badge) is used in the header, footer,
  About and 404 pages; the generated monogram placeholder was removed.
  `VITE_LOGO_URL` remains an optional override.
- **Social profiles and YouTube playlist:** YouTube (`@SAFACBueatown`) and
  TikTok (`@safac101`) links added to the footer and Contact page, with
  `VITE_TIKTOK_URL` added as an optional override. The Music Library now links
  the supplied 10th-anniversary YouTube playlist and channel; no third-party
  player is embedded.
- `docs/media-manifest.md` records the emblem provenance, anthem audio/PDF
  provenance and supplied social/playlist links.
- **Choir anthem supplied and integrated:** `public/media/audio/safac-buea-anthem.mp3`
  and `public/media/songs/safac-buea-anthem.pdf` are copied unchanged from
  `media-source/safac-anthem/`; title, credits, key and time signature come from
  the supplied sheet.

### Changed

- Replaced all nine AI-generated placeholder photographs and removed the
  illustrative-image disclosure component and lightbox/footer notices; all
  imagery now comes from supplied SAFAC media.
- Gallery categories and captions now describe the real supplied photographs;
  Events & Gallery and all page hero/editorial imagery use the real photos.
- Updated social sharing image, page copy, progress/handover docs and test/QA
  documentation for the media library, choir anthem, emblem, social profiles
  and playlist.

### Removed

- The nine placeholder WebP files from `src/assets/images/`.

### Fixed

- Responsive layout bugs across 280 px–2560 px viewports: the About motto no
  longer forces horizontal scrolling, long gallery filter pills and button
  labels wrap instead of overflowing, identity rows and step grids reflow at
  tablet widths, the lightbox image stays usable at 320 px, the contact map card
  stacks cleanly on narrow screens, the Contact page’s YouTube/TikTok handle
  links wrap at 280 px, and the header subtitle fits at 320 px.

## [1.0.0] — 2026-12-12

### Added

- Public website for St. Francis of Assisi Choir (SAFAC), Buea Town, built with
  React 18, TypeScript and Vite.
- Nine routes: Home, About, Our Ministry, Membership, Events & Gallery, Invite
  SAFAC, Contact, Constitution and Privacy, plus a branded 404.
- Shared layout with skip link, sticky header, desktop navigation, accessible
  mobile menu, footer and scroll manager.
- Typed content layer for identity, aims, governance, ministries, membership,
  invitations, events and the Constitution.
- Membership, invitation and contact forms with shared validation, honeypot and
  a three-mode delivery pipeline (JSON endpoint → `mailto:` draft → local
  storage) that never claims delivery without a backend confirmation.
- Events with upcoming/past filtering and honest empty states.
- Filterable photo gallery with a keyboard-accessible modal lightbox.
- Plain-language index of all 22 Constitution articles, with the authoritative
  PDF published at `/documents/safac-constitution.pdf`.
- Privacy notice describing the actual data flow of each form mode.
- Self-hosted Inter and Cormorant Garamond via Fontsource; WebP imagery stored in
  the repository; no third-party runtime requests.
- Per-route title, description, canonical, Open Graph and Twitter metadata, plus
  Organization/MusicGroup structured data.
- Build-time `404.html`, per-route shell copies (HTTP 200 deep links),
  `sitemap.xml` and `robots.txt` generation.
- Brand favicon, app icons, web manifest and a 1200×630 social image.
- Vitest unit tests for validation, event filtering/formatting and inquiry
  serialisation.
- GitHub Actions CI (lint, format, typecheck, test, build) and Pages deployment.
- Documentation: SRS, architecture, design system, audit, content sources,
  deployment, testing, security, contributing and eight ADRs.

### Changed

- Replaced the Magic Patterns multi-screen export with a single-page application
  and a shared layout.
- Corrected fees, alumni terms, distant-member expectations, the observation
  period, invitation fee range and governance facts against the Constitution.
- Replaced `framer-motion` entrances with CSS transitions and an
  IntersectionObserver reveal.
- Corrected the rehearsal times and added the Article XXI caveat that they may
  change.
- Replaced remote fonts and images with self-hosted assets.

### Removed

- Hashed screen folders, separate HTML entry points, canvas files and `__mp-*`
  preview shims from the design export.
- Unverified membership statistics, founding date, officer names and event dates.
- Any wording that implied a form had been delivered when no backend was
  configured.

### Security

- No secrets in the client; only public `VITE_*` configuration.
- No `dangerouslySetInnerHTML`; React escapes all content.
- External links use `rel="noreferrer noopener"`.
- Honeypot and validation reduce automated form abuse.

[Unreleased]: https://github.com/BebsYanski/safac-website/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/BebsYanski/safac-website/releases/tag/v1.0.0
