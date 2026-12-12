# Security

**Project:** SAFAC Website
**Model:** Public static site, no server, no database, no accounts, no secrets in
the client.

This is a small attack surface by design. This document states the threats that
remain and how to report a problem.

---

## 1. Reporting a vulnerability

Do **not** open a public issue for a security problem.

Contact the maintainer privately:

- GitHub: open a [private security advisory](https://github.com/BebsYanski/safac-website/security/advisories/new)
- Or email the choir’s maintainer once a public contact is configured.

Include the URL, a description, reproduction steps and impact. You will receive
an acknowledgement as soon as possible. Please allow reasonable time for a fix
before disclosure.

---

## 2. What the site does and does not do

| Property                         | Status                                                  |
| -------------------------------- | ------------------------------------------------------- |
| Server-side code                 | None                                                    |
| Database                         | None                                                    |
| Authentication / accounts        | None                                                    |
| Payment processing               | None                                                    |
| Cookies set by the app           | None                                                    |
| Analytics / tracking             | None                                                    |
| Third-party scripts              | None                                                    |
| Secrets in the bundle            | None (only public `VITE_*` values)                      |
| User input persisted server-side | Only if a form endpoint is configured, by that provider |

`VITE_*` variables are compiled into the public bundle. **Never put a secret,
API key with write access, or private token in a `VITE_*` variable.**

---

## 3. Threat model

| Threat                                | Vector               | Mitigation                                                                                          |
| ------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------- |
| Cross-site scripting                  | Reflected user input | React escapes all content; no `dangerouslySetInnerHTML`; content is typed constants                 |
| Malicious form payloads               | Inquiry fields       | Length limits, validation, honeypot; endpoint provider should validate and rate-limit               |
| Spam / bot submissions                | Public forms         | Hidden honeypot; provider-side spam controls recommended                                            |
| Phishing via lookalike links          | Social profiles, map | External links open with `rel="noreferrer noopener"`; no user-supplied URLs are rendered            |
| Data leakage through a form endpoint  | Third-party provider | Choose a reputable provider, configure retention, document it in the privacy notice                 |
| Supply-chain compromise               | npm dependencies     | Lockfile, Dependabot, minimal dependency count                                                      |
| Clickjacking                          | Embedding the site   | GitHub Pages sets `X-Frame-Options`/CSP where supported; a custom host should add `frame-ancestors` |
| Information disclosure in source maps | Build artefacts      | Source maps disabled in production (`build.sourcemap: false`)                                       |
| Stale deployed content                | Caching              | Hashed asset names; `index.html` served fresh                                                       |

### Out of scope

- Denial of service against GitHub Pages (host responsibility).
- Vulnerabilities in the visitor’s browser or operating system.
- Social engineering of choir members outside the website.

---

## 4. Handling inquiries

- **Endpoint mode:** data is sent to the configured endpoint over HTTPS. The
  provider’s security and retention apply. Do not log payloads in a way that
  exposes personal data.
- **Email mode:** the message is composed in the visitor’s own mail client.
- **Manual mode:** data stays in the visitor’s browser (`localStorage`, key
  `safac:inquiries`, maximum 25 entries) until they clear site data.

The site asks only for what is needed to answer: name, email, phone/WhatsApp and
the enquiry details. It does not ask for dates of birth, financial information or
identity documents.

---

## 5. Recommended hardening for a custom host

If the site moves off GitHub Pages, add:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data: https:;
  style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self';
  frame-src https://www.google.com; connect-src 'self' https://formspree.io;
  base-uri 'self'; form-action 'self' https://formspree.io; frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Adjust `connect-src` and `frame-src` to match the endpoint and map you actually
configure. Never add `'unsafe-eval'`.

---

## 6. Dependency policy

- Dependencies are pinned in `package-lock.json`; CI uses `npm ci`.
- Dependabot checks npm and GitHub Actions weekly.
- Prefer the platform over a package. The project deliberately avoids a UI
  library, an animation library, a date library and a state manager.
- Review lockfile changes in pull requests; do not merge a major upgrade without
  running the full test and manual QA suite.

---

## 7. Responsible disclosure and credit

Valid reports will be acknowledged and, with permission, credited in the release
notes. There is no paid bounty.
