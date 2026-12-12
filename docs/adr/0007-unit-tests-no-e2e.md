# ADR-0007 — Vitest unit tests; no end-to-end suite in v1

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The site is a static brochure with three forms, a gallery and a
  menu. The team is small and the deployment is low-risk.

## Decision

- Unit-test pure logic with **Vitest**: validation, event filtering/formatting
  and inquiry transcription.
- Enforce types, lint and formatting in CI.
- Verify browser behaviour with written manual scripts (`docs/TESTING.md`).
- Defer Playwright and automated accessibility tooling until the site grows a
  CMS, accounts, payments or more interactive state.

## Rationale

- The risky logic is in `src/lib/`, which is pure and cheap to test.
- The interactive surface (menu, gallery, lightbox) is small enough to verify by
  hand each release.
- A browser suite adds significant CI time, flakiness and maintenance for a site
  that changes infrequently.
- Tests run in Node; no DOM environment is needed.

## Alternatives considered

| Alternative           | Why not (for v1)                                                            |
| --------------------- | --------------------------------------------------------------------------- |
| Playwright E2E        | Valuable but heavy for five static pages; revisit if features grow          |
| React Testing Library | Would test implementation more than behaviour for presentational components |
| Jest                  | Vitest shares the Vite pipeline and needs less configuration                |
| No tests              | Validation and date logic are too easy to break silently                    |

## Consequences

**Positive**

- Fast, deterministic CI.
- Core logic is protected.
- No browser binaries or flaky selectors to maintain.

**Negative**

- Regressions in keyboard behaviour or layout require manual detection.
- Accessibility is verified with Lighthouse and manual checks, not assertions.
- The manual scripts must actually be run; they are release-checklist items.
