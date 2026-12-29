# ADR-0004 — Self-host fonts and images; CSS motion instead of framer-motion

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The export loaded fonts from a third-party network and used
  `framer-motion` for simple entrance animations. Images were remote.

## Decision

1. **Fonts:** `@fontsource/inter` and `@fontsource/cormorant-garamond` are
   installed and imported in `main.tsx`. Only the weights used are loaded.
2. **Images:** the nine design images were downloaded, converted to WebP and
   imported from `src/assets/images/`, so Vite fingerprints them and applies the
   correct base path.
3. **Motion:** `framer-motion` was removed. Entrances use a small
   `IntersectionObserver` component with a CSS transition; the menu and lightbox
   use CSS keyframes. Everything respects `prefers-reduced-motion`.

## Rationale

- **Privacy:** no request to Google Fonts or an image CDN, so no third-party IP
  or referrer leak.
- **Resilience:** the site renders identically offline once cached, and is not
  affected by CDN blocking or rate limits.
- **Performance:** self-hosted WebP with correct dimensions (~1.1 MB total) beats
  remote originals; removing an animation library saves tens of kilobytes of
  JavaScript and a runtime loop.
- **Control:** font weights and image crops are explicit.

## Alternatives considered

| Alternative                     | Why not                                                  |
| ------------------------------- | -------------------------------------------------------- |
| Google Fonts CDN                | Privacy leak, extra connection, blocked in some networks |
| Keep framer-motion              | Large runtime for fades that CSS handles in a few lines  |
| Remote images                   | Slow, uncontrollable, can disappear                      |
| `next/image`-style optimisation | Requires a server; Vite has no equivalent                |

## Consequences

**Positive**

- Smaller, faster, more private, more predictable.
- Assets are versioned and cacheable for a year (hashed names).
- Reduced motion is honoured centrally.

**Negative**

- Replacing an image means a code change and redeploy.
- Font subsets and weights must be managed manually.
- CSS animations are less expressive than a motion library (accepted: the design
  uses only short fades and slides).

## Addendum — 29 December 2026

The nine original design illustrations were subsequently replaced by 23 optimised
WebP photographs supplied by the choir, and self-hosted video, audio and song
PDFs were added. See [ADR-0009](0009-self-hosted-media-curation.md) and
`docs/CONTENT.md` §7 for the media curation rules and exclusions.
