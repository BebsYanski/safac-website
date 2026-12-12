# ADR-0003 — Three-mode inquiry delivery with honest statuses

- **Status:** Accepted
- **Date:** 12 December 2026
- **Deciders:** Maintainers
- **Context:** The prototype had no form handling. The choir has not yet supplied
  a backend, an email address or a WhatsApp number. The site must not claim a
  message was delivered when it was not.

## Decision

All three forms share one pipeline (`useInquiryForm` → `submitInquiry` →
`FormStatusNotice`) with three delivery modes, chosen at build time:

1. **Endpoint** — if `VITE_FORM_ENDPOINT` is set, `POST` JSON with a 15-second
   timeout. Only a 2xx response yields `sent` (“Received”).
2. **Email** — if no endpoint but `VITE_CONTACT_EMAIL` is set, prepare a
   `mailto:` draft. The UI states nothing has been sent until the visitor sends.
3. **Manual** — otherwise, store up to 25 inquiries in `localStorage` and offer
   copying. The UI states the message was not transmitted.

A hidden honeypot is checked before validation.

If an endpoint is configured but fails, the pipeline **falls through** to email
or manual mode rather than discarding the visitor’s text. This means a failed
endpoint does not produce the `error` state; `error` is reserved for unexpected
exceptions in the pipeline. The transcript is always available to copy.

## Status vocabulary

| Status       | Meaning                            |
| ------------ | ---------------------------------- |
| `idle`       | Nothing submitted                  |
| `submitting` | Request in flight, button disabled |
| `sent`       | Endpoint confirmed 2xx             |
| `email`      | Draft prepared, not sent           |
| `manual`     | Saved locally, not transmitted     |
| `error`      | Unexpected failure, text preserved |

## Alternatives considered

| Alternative                                        | Why not                                                          |
| -------------------------------------------------- | ---------------------------------------------------------------- |
| Always show success                                | Dishonest; the user may believe the choir received it            |
| Require a backend before shipping forms            | Blocks a useful preview and the rest of the site                 |
| Disable forms when no channel exists               | Hides the core action; a saved/copyable draft is more useful     |
| Send directly to an email address from the browser | Not possible without a third party; leaks an address to scrapers |

## Consequences

**Positive**

- No false delivery claims.
- The visitor never loses typed text.
- The same code works before and after a backend is connected.
- Privacy notice can describe the real behaviour precisely.

**Negative**

- Three behaviours to test manually (MT-05 to MT-07).
- Manual mode is not a real contact channel; it must not be marketed as one.
- Endpoint failures degrade silently to a weaker mode, so the provider should be
  monitored.
