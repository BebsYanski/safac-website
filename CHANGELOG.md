# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `docs/PROGRESS.md`: delivery status, remaining work, and the full photograph,
  video, audio, document, text and decision request for the choir.

### Fixed

- Responsive layout bugs across 280 px–2560 px viewports: the About motto no
  longer forces horizontal scrolling, long gallery filter pills and button
  labels wrap instead of overflowing, identity rows and step grids reflow at
  tablet widths, the lightbox image stays usable at 320 px, the contact map card
  stacks cleanly on narrow screens, and the header subtitle fits at 320 px.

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
