# ADR-0006 — Tailwind CSS 4 with a single design-token theme

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The export mixed utility classes with arbitrary hex values and
  inline styles. The visual language (navy, gold, ivory, Cormorant, Inter) is
  consistent and should be encoded once.

## Decision

Use Tailwind CSS 4 configured through `@theme` in `src/styles/index.css`:

- Colour tokens: `navy-*`, `gold-*`, `ivory-*`, plus `ink`, `muted`, `line`.
- Font tokens: `--font-serif` (Cormorant Garamond), `--font-sans` (Inter).
- Easing token: `--ease-out-soft`.
- Custom CSS limited to base typography, focus rings, the reveal transition and
  two keyframes.

Components use semantic token classes (`bg-navy-950`, `text-gold-700`). Arbitrary
hex values are not permitted in new code.

## Alternatives considered

| Alternative               | Why not                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| CSS Modules               | More files and mental overhead; no token system out of the box            |
| styled-components         | Runtime CSS-in-JS, larger bundle, less predictable                        |
| Plain global CSS          | The prototype’s problem: ad-hoc values and duplication                    |
| Tailwind with a JS config | Tailwind 4’s CSS-first `@theme` is simpler and colocated with base styles |

## Consequences

**Positive**

- One place to change a colour or typeface.
- Consistent spacing, contrast and hover states.
- Small CSS output after purging (~65 KB raw, ~11 KB gzipped).
- `cn()` resolves conflicting classes when composing variants.

**Negative**

- Long class strings in JSX; mitigated by extracting repeated patterns into
  components.
- Tailwind major versions have breaking changes; the dependency is pinned in the
  lockfile and upgraded deliberately.
