# ADR-0001 — Rebuild as a static SPA on GitHub Pages

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The Magic Patterns export was a set of separate HTML screens with
  hashed folders, a canvas file and `__mp-*` preview shims. It could not be
  deployed as one coherent site.

## Decision

Rebuild the site as a single-page React application:

- React 18 + TypeScript + Vite.
- `react-router-dom` with `BrowserRouter` and a shared layout route.
- Static output deployed to GitHub Pages.
- A shell copy per known route for HTTP 200 deep links, plus `404.html` for unknown paths.

## Alternatives considered

| Alternative                  | Why not                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Keep the multi-page export   | No shared layout, broken navigation, no build story                                                                           |
| Next.js with SSR/SSG         | Adds a server runtime or a Node build service for a five-page brochure site; overkill                                         |
| Astro                        | Excellent fit, but the team’s existing knowledge and the supplied design are React; the migration cost outweighed the benefit |
| A CMS-based site (WordPress) | Hosting, maintenance, security patches and cost with no editorial team to justify it                                          |

## Consequences

**Positive**

- One shell, one bundle, consistent header/footer.
- Client-side navigation is instant.
- Hosting is free and maintenance is minimal.
- Deep links work via the 404 fallback.

**Negative**

- Social crawlers that ignore JavaScript see base metadata rather than per-page
  metadata. Acceptable for v1; a prerender step can be added later.
- No server means forms need an external endpoint or a fallback (ADR-0003).
- GitHub Pages base-path handling requires care (documented in DEPLOYMENT.md).
