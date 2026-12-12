# ADR-0005 — Environment-driven contact configuration with visible placeholders

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The choir had not supplied an email address, phone number,
  WhatsApp number, social profiles, map embed or official emblem. The design
  export contained no verified values either.

## Decision

Operational values are read at build time from `VITE_*` variables in
`src/content/site.ts`. Empty strings normalise to `null`. Components branch on
`null` and render an explicit placeholder or an explanatory empty state.

- Never substitute invented contact details.
- Never render a dead button (for example, a WhatsApp button with no number).
- Explain what is missing and how it will behave once supplied.

## Alternatives considered

| Alternative                                     | Why not                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| Hard-code plausible details                     | Publishing unverified contact data is harmful and embarrassing          |
| Hide missing sections entirely                  | Visitors cannot tell whether a channel exists or the page is incomplete |
| Use a placeholder phone like `+237 000 000 000` | Looks real; invites false calls and undermines trust                    |
| Configure via a runtime API                     | Requires a backend; the site has none                                   |

## Consequences

**Positive**

- The same codebase builds a preview and a complete production site.
- Missing data is unmistakable to the choir and to visitors.
- Contact details are not required in source control.
- `docs/CONTENT.md` has a single register of what is missing.

**Negative**

- Changing a contact detail requires a rebuild and redeploy.
- Placeholders are visible in production if configuration is forgotten; this is
  intentional and is a release-checklist item.
- `VITE_*` values are public; they must never be secrets.
