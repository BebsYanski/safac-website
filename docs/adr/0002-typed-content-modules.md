# ADR-0002 — Content as typed TypeScript modules, not a CMS

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers

## Context

The choir needs to publish identity, ministry, membership, fee, governance and
event information. Updates are infrequent. There is no editorial team, no budget
for a CMS and no server.

The design export mixed copy into components, which made facts hard to audit and
easy to duplicate inconsistently.

## Decision

All content lives in typed modules under `src/content/`. Components import what
they render and contain no policy, fees, dates or names.

- Content is checked by TypeScript at build time.
- One edit updates every surface.
- The Constitution remains the source of truth; content modules encode it.

## Alternatives considered

| Alternative                          | Why not                                                                                |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| Headless CMS (Sanity, Contentful)    | Extra service, account, schema, cost and runtime fetch for a site that changes monthly |
| Markdown files with a content loader | Adds a build-time parser and still requires a developer to merge                       |
| JSON files fetched at runtime        | Introduces a loading state, cache behaviour and a second source of truth               |
| Hard-coded copy in components        | Current state of the export; caused duplication and drift                              |

## Consequences

**Positive**

- Build fails on malformed content.
- Facts are auditable in one place.
- No runtime fetch, no cache invalidation, no CMS outage.
- Reviewable in pull requests with full diffs.

**Negative**

- A developer (or comfortable volunteer) must edit and redeploy to change copy.
- No rich-text editing or scheduling.
- A future CMS migration would need a mapping layer.

The trade-off is accepted because update frequency is low. The migration path is
documented in `docs/ARCHITECTURE.md` §17.
