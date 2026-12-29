# Architecture Decision Records

Short, dated records of decisions that shaped the site. Each states the context,
the decision, the alternatives and the consequences.

| ADR                                           | Decision                                                           | Status   |
| --------------------------------------------- | ------------------------------------------------------------------ | -------- |
| [0001](0001-static-spa-on-github-pages.md)    | Rebuild as a static SPA on GitHub Pages                            | Accepted |
| [0002](0002-typed-content-modules.md)         | Content as typed TypeScript modules, not a CMS                     | Accepted |
| [0003](0003-inquiry-delivery-modes.md)        | Three-mode inquiry delivery with honest statuses                   | Accepted |
| [0004](0004-self-hosted-assets-css-motion.md) | Self-host fonts and images; CSS motion instead of framer-motion    | Accepted |
| [0005](0005-environment-driven-contact.md)    | Environment-driven contact configuration with visible placeholders | Accepted |
| [0006](0006-tailwind-design-tokens.md)        | Tailwind CSS 4 with a single design-token theme                    | Accepted |
| [0007](0007-unit-tests-no-e2e.md)             | Vitest unit tests; no end-to-end suite in v1                       | Accepted |
| [0008](0008-publish-constitution.md)          | Publish the Constitution and summarise it publicly                 | Accepted |
| [0009](0009-self-hosted-media-curation.md)    | Self-host curated media; keep raw uploads outside Git              | Accepted |

## Adding an ADR

1. Copy the structure of an existing record.
2. Number it sequentially: `0010-short-title.md`.
3. Keep it to one decision; link related ADRs.
4. Add it to the table above.
5. Update `docs/ARCHITECTURE.md` if the decision changes the design.

Superseded records are not deleted. Mark them `Superseded by ADR-XXXX` and keep
the history.
