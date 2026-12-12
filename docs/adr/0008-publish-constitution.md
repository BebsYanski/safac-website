# ADR-0008 — Publish the Constitution and summarise it publicly

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Choir (owner) and maintainers
- **Context:** The Constitution exists as a PDF and governs identity, membership,
  fees, governance and discipline. The design export referenced the document but
  did not publish it or make its contents navigable. Visitors had to ask for
  basic facts that the document already answers.

## Decision

1. Publish the authoritative PDF at `/documents/safac-constitution.pdf` from
   `public/`, with a stable URL on every host.
2. Provide `/constitution` with:
   - six key facts at a glance,
   - a download and an open-in-browser action,
   - all 22 articles with a plain-language summary and selected points,
   - an explicit statement that the PDF is authoritative and the summary does
     not amend it.
3. Link to the page from the header area (mission section), About governance,
   the footer and the Membership page.
4. Keep an internal reference copy at `docs/reference/` for maintainers.

## Rationale

- Transparency: members and prospective members can read the rules before
  joining.
- Accuracy: a single authoritative download reduces paraphrase drift.
- Accessibility: 22 expandable summaries are easier to scan than a PDF,
  especially on a phone.
- Trust: publishing the governing document signals accountability.

## Alternatives considered

| Alternative                           | Why not                                                                |
| ------------------------------------- | ---------------------------------------------------------------------- |
| Link to a Google Drive copy           | Unstable URL, third-party dependency, unclear ownership                |
| Only publish the PDF                  | Poor mobile reading, no overview, no deep links                        |
| Rewrite the Constitution as HTML only | Risks divergence from the adopted text                                 |
| Keep it internal                      | Contradicts the choir’s stated openness; visitors cannot verify claims |

## Consequences

**Positive**

- Every published policy can be traced to an article.
- The site becomes self-explanatory for membership and invitations.
- One PDF to update when the Constitution is amended (every two years).

**Negative**

- The summary must be maintained alongside the PDF. When the Constitution is
  amended, `src/content/constitution.ts` and the content source map must be
  updated in the same pull request.
- The PDF is public and indexed; this is intended, and the choir approved it.
- Large PDFs can be slow on mobile; the file is small (~200 KB) and separate from
  the initial page load.
