# Software Requirements Specification (SRS)

**Project:** SAFAC Website — St. Francis of Assisi Choir, Buea Town
**Document version:** 1.1 (media update)
**Status:** Implemented baseline
**Date:** 29 December 2026
**Owner:** SAFAC Executive Committee (product owner) · Maintainers (engineering)
**Repository:** <https://github.com/BebsYanski/safac-website>

---

## 1. Introduction

### 1.1 Purpose

This document specifies the requirements for the official public website of the
St. Francis of Assisi Choir (SAFAC), a Catholic music ministry of St. Anthony of
Padua Parish, Buea Town, Cameroon.

It is written so that three audiences can use it:

1. **The choir** can confirm that the website says what it means and does what it
   needs.
2. **Maintainers and future contributors** can change the site without guessing
   intent, data sources or constraints.
3. **Reviewers** can verify delivery against explicit, testable requirements.

### 1.2 Scope

The product is a **static, client-rendered marketing and information website**
with three inquiry forms. It covers:

- The choir’s identity, story, mission, values and governance.
- Its ministries and the weekly rehearsal schedule.
- Membership categories, fees, process and an inquiry form.
- Events, a categorised photo gallery and a self-hosted video gallery.
- A Music Library featuring the SAFAC Buea Anthem (audio and sheet PDF), with a
  searchable catalogue of sheet-music/songbook PDFs, audio recordings and a
  sheet-music image.
- Invitations to sing, including the Constitution’s fee framework.
- Contact channels and a contact form.
- A plain-language index of the Constitution with the authoritative PDF.
- A privacy notice.

It does **not** include member accounts, payments, a content management system,
an event booking engine, email marketing, analytics, or a database owned by the
choir. Those are explicitly out of scope (§6).

### 1.3 Definitions and acronyms

| Term                 | Meaning                                                                                       |
| -------------------- | --------------------------------------------------------------------------------------------- |
| **SAFAC**            | St. Francis of Assisi Choir, Buea Town                                                        |
| **The Constitution** | The SAFAC Constitution, the choir’s governing document                                        |
| **SPA**              | Single-Page Application — one HTML shell, client-side routing                                 |
| **Inquiry**          | A membership, invitation or contact message submitted through a form                          |
| **Delivery channel** | The mechanism that carries an inquiry from the browser to the choir                           |
| **Endpoint**         | An HTTP service that accepts a JSON POST and confirms receipt                                 |
| **Fallback**         | The behaviour used when no endpoint or email address is configured                            |
| **Placeholder**      | A visibly marked value the choir has not yet supplied                                         |
| **FR / NFR**         | Functional / Non-functional requirement                                                       |
| **WCAG**             | Web Content Accessibility Guidelines                                                          |
| **LCP / CLS / INP**  | Core Web Vitals: Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint |

### 1.4 References

| Reference                                                  | Use                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `public/documents/safac-constitution.pdf`                  | Authoritative source for identity, membership, governance, fees, rehearsals and discipline |
| `docs/ARCHITECTURE.md`                                     | Technical design that satisfies this SRS                                                   |
| `docs/DESIGN_SYSTEM.md`                                    | Visual and interaction rules                                                               |
| `docs/CONTENT.md`                                          | Content inventory, source mapping and placeholder register                                 |
| `docs/DEPLOYMENT.md`                                       | Hosting, configuration and form-backend setup                                              |
| `docs/adr/`                                                | Architecture Decision Records                                                              |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/)                  | Accessibility target                                                                       |
| [IEEE 830-1998](https://standards.ieee.org/ieee/830/1222/) | Structure inspiration for this document                                                    |

### 1.5 Document conventions

- **MUST** — required for acceptance.
- **SHOULD** — expected unless a documented reason prevents it.
- **MAY** — optional.
- Requirement IDs are stable: `FR-<area>.<n>` and `NFR-<area>.<n>`.
- “Content truth” means the Constitution first, then a value explicitly supplied
  by the choir, then the approved design copy. A designer’s placeholder is never
  treated as verified fact.

---

## 2. Overall description

### 2.1 Product vision

> A calm, dignified website that lets anyone in Buea Town and beyond understand
> who SAFAC is, hear what it stands for, join it, invite it, or reach it — without
> the choir needing a server, a database or a paid platform.

The design language inherited from the Magic Patterns prototype — navy, gold and
ivory; Cormorant Garamond headings; generous space; restrained motion — is
retained. The engineering around it is rebuilt for maintainability, accuracy and
honest behaviour.

### 2.2 Product perspective

```mermaid
flowchart LR
  Visitor[Visitor<br/>phone or desktop] -->|HTTPS| Site[SAFAC static site<br/>GitHub Pages]
  Site -->|JSON POST if configured| Endpoint[Form endpoint<br/>Formspree / Basin / serverless]
  Site -->|mailto: if configured| Mail[Visitor's email app]
  Site -->|localStorage if neither| Browser[Visitor's browser]
  Site -->|download| PDF[SAFAC Constitution PDF]
  Endpoint --> Choir[SAFAC inbox]
  Mail --> Choir
```

The site is deliberately **backend-optional**. It is fully readable and
navigable with no server. Forms degrade through three explicitly labelled modes
(§4.10).

### 2.3 Stakeholders and users

| Stakeholder                   | Goal on the site                                             | Success signal                                          |
| ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Prospective member            | Understand what membership involves and express interest     | Completes a membership inquiry with valid details       |
| Distant member / alumni       | Find the conditions and reconnect                            | Reaches the alumni section or submits an alumni inquiry |
| Person inviting the choir     | Understand occasions, fees and logistics; send an invitation | Completes an invitation inquiry with a future date      |
| Parishioner / general visitor | Learn who the choir is and what it does                      | Reads About/Ministry; finds contact route               |
| Choir leadership              | Present accurate identity and governance                     | Content matches the Constitution; no invented facts     |
| Maintainer                    | Update content and deploy safely                             | One-file edits; CI passes; no server administration     |

### 2.4 Operating environment

- Modern evergreen browsers: Chrome/Edge 111+, Firefox 111+, Safari 16.4+.
- JavaScript enabled. A `<noscript>` message points to the Constitution PDF.
- Viewports from 280 px to 2560 px; touch and keyboard input.
- Hosted as static files on GitHub Pages (or any static host).
- Optional environment variables provide contact details, a logo override, map
  and form endpoint at build time; the supplied emblem, YouTube channel and
  TikTok profile are bundled defaults.

### 2.5 Design and implementation constraints

- **C-1:** No fact about the choir may be invented. Missing values are shown as
  placeholders or omitted.
- **C-2:** The Constitution is authoritative. Where the original design copy
  contradicted it, the implementation follows the Constitution and records the
  change in `docs/AUDIT.md`.
- **C-3:** No server or database may be required for the site to function.
- **C-4:** The site must deploy to GitHub Pages under a repository sub-path
  without broken links or assets.
- **C-5:** The site must not claim an inquiry was delivered unless a backend
  confirmed it.
- **C-6:** Photographs, videos, audio and song files are supplied SAFAC media,
  curated into published outputs. AI-generated illustrative placeholders and
  their on-page disclosures have been removed; captions and alt text describe
  only what is visible and never identify members.
- **C-7:** Contact details, event dates, officer names and founding year are
  supplied by the choir or omitted; engineering must not fill them with guesses.
  The supplied emblem and social profiles are used as provided.
- **C-8:** Only curated, optimised media outputs are committed and built. Raw
  uploads stay outside Git in `media-source/`; private/unrelated documents and
  media whose relation to SAFAC is unverified (the Talk with Doctor Wantim Mabel
  clips) are excluded. Consent/rights confirmation remains a documented handover
  item.

### 2.6 Assumptions and dependencies

- **A-1:** The choir will supply a form endpoint, an email address or a WhatsApp
  number before the site is promoted as a contact channel.
- **A-2:** The Constitution PDF supplied in the repository is the current
  adopted text.
- **A-3:** The parish name and town supplied in the design are correct.
- **A-4:** GitHub remains the source host and Pages remains an acceptable host.
- **A-5:** Fontsource packages and npm registry access are available at build
  time; the built site itself has no runtime dependency on either.

### 2.7 Out of scope

- Member login, profiles, dues payment or receipts.
- Online event booking with deposits or contracts.
- A CMS; content is edited in typed TypeScript modules.
- Multi-language UI (English only in v1).
- Live streaming, embedded video hosting or audio upload.
- Analytics, advertising, tracking pixels or marketing automation.
- Automated email replies.
- Native mobile applications.
- A public directory of members or officers (names are not published until the
  choir supplies a verified list).

---

## 3. System features and functional requirements

Priorities: **M** = must, **S** = should, **C** = could.

### 3.1 Global shell and navigation

| ID      | Priority | Requirement                                                                                                              |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------ |
| FR-1.1  | M        | Every page renders inside one shell with a skip link, header, main landmark and footer.                                  |
| FR-1.2  | M        | The header links to Home, About Us, Our Ministry, Membership, Events & Gallery, Music, Invite SAFAC and Contact.         |
| FR-1.3  | M        | The current page is visually indicated and exposed with `aria-current="page"`.                                           |
| FR-1.4  | M        | On viewports below 1280 px the main navigation collapses into a labelled menu button.                                    |
| FR-1.5  | M        | The mobile menu closes on Escape, on route change and on link activation; focus returns to the trigger on Escape.        |
| FR-1.6  | M        | Opening the mobile menu locks background scroll and compensates for scrollbar width.                                     |
| FR-1.7  | M        | Navigation scrolls to the top on a new route, and to a named section when a hash is present.                             |
| FR-1.8  | M        | The footer repeats primary navigation, exposes the Constitution PDF and Privacy notice, and states the choir’s location. |
| FR-1.9  | S        | The footer shows contact rows as placeholders when values are missing, never as blank or fake data.                      |
| FR-1.10 | S        | A visible “Back to top” link returns to `#main`.                                                                         |

**Acceptance:** From any page, keyboard-only navigation reaches every link; the
active page is announced; deep links such as `/membership#alumni` land on the
alumni section; no horizontal scroll at 280 px.

### 3.2 Home page

| ID      | Priority | Requirement                                                                                                                  |
| ------- | -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| FR-2.1  | M        | The hero identifies the choir, states its positioning and offers primary paths to About and Membership.                      |
| FR-2.2  | M        | The motto “Peace — Goodness — Fraternity” is visible in the hero.                                                            |
| FR-2.3  | M        | A welcome section introduces the ministry and links to About.                                                                |
| FR-2.4  | M        | Four identity threads are presented: Faith & Worship, Music & Evangelization, Fellowship & Fraternity, Service & Compassion. |
| FR-2.5  | M        | The mission section lists the five aims of Article III verbatim in substance.                                                |
| FR-2.6  | M        | A link to the Constitution is available from the mission section.                                                            |
| FR-2.7  | M        | Six activity tiles link to Ministry or Events.                                                                               |
| FR-2.8  | M        | The rehearsal card displays Mondays 3:00 PM and Saturdays 4:00 PM with the Constitution’s caveat that times may change.      |
| FR-2.9  | M        | An events preview reflects published events; with none, it shows an honest empty state.                                      |
| FR-2.10 | M        | A gallery preview links to Events & Gallery and shows real supplied photographs without an illustrative-image disclosure.    |
| FR-2.11 | M        | A final call to action offers About, Membership and Invite.                                                                  |
| FR-2.12 | S        | A section states the number of Music Library PDF titles and links to `/music`.                                               |

### 3.3 About and governance

| ID      | Priority | Requirement                                                                                                                            |
| ------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| FR-3.1  | M        | The page explains who SAFAC is and its relationship to the parish.                                                                     |
| FR-3.2  | M        | An identity table states official name, abbreviation, parish, location, patron, motto and salutation.                                  |
| FR-3.3  | M        | Mission lists the five constitutional aims.                                                                                            |
| FR-3.4  | M        | Vision is shown with a visible note that it is an aspirational reading, not constitutional wording.                                    |
| FR-3.5  | M        | Eight core values are presented.                                                                                                       |
| FR-3.6  | M        | Governance facts include the two bodies, two-year officer terms, December elections, three General Assemblies per year and 60% quorum. |
| FR-3.7  | M        | The eleven Executive Committee offices are listed with a concise duty drawn from Article VII.                                          |
| FR-3.8  | M        | Officer names are not shown unless verified data exists.                                                                               |
| FR-3.9  | M        | The motto and salutation are given a dedicated section.                                                                                |
| FR-3.10 | S        | The parish section links to Ministry and Contact.                                                                                      |

### 3.4 Our Ministry

| ID     | Priority | Requirement                                                                                                                     |
| ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------- |
| FR-4.1 | M        | Six ministries are presented: liturgical music, evangelization, training, cultural expression, outreach, spiritual development. |
| FR-4.2 | M        | Each ministry has a heading, explanation and three supporting points.                                                           |
| FR-4.3 | M        | A jump navigation lists all six sections and anchors to them.                                                                   |
| FR-4.4 | M        | The training section includes the documented rehearsal schedule and its caveat.                                                 |
| FR-4.5 | M        | The page ends with calls to join or invite the choir.                                                                           |

### 3.5 Membership

| ID      | Priority | Requirement                                                                                                         |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------- |
| FR-5.1  | M        | Regular membership is explained with resident and distant categories.                                               |
| FR-5.2  | M        | Fees are shown: 500 FCFA new registration, 300 FCFA yearly renewal, 100 FCFA monthly dues.                          |
| FR-5.3  | M        | Distant members’ minimum of five activities per year and financial obligations are stated.                          |
| FR-5.4  | M        | Alumni membership is presented with the 5,000 FCFA registration fee and the non-voting/eligibility condition.       |
| FR-5.5  | M        | Alumni benefits state one free event per year within Buea and at least half the standard fee for additional events. |
| FR-5.6  | M        | Six membership benefits are listed.                                                                                 |
| FR-5.7  | M        | The joining process is five steps, including the at least one-month observation period and the dress requirement.   |
| FR-5.8  | M        | Registration includes a membership card and a copy of the Constitution; uniform acquisition is explained.           |
| FR-5.9  | M        | Member commitments are stated, with a pointer to the Constitution for attendance and fines.                         |
| FR-5.10 | M        | At least six frequently asked questions are answered without inventing policy.                                      |
| FR-5.11 | M        | A membership inquiry form collects name, email, phone/WhatsApp, interest, optional voice part and optional message. |
| FR-5.12 | M        | The form validates required fields and email/phone format before submission.                                        |
| FR-5.13 | M        | On success it states that the inquiry does not itself create membership.                                            |
| FR-5.14 | M        | The form offers WhatsApp as a fallback only when a number is configured.                                            |

### 3.6 Events and gallery

| ID      | Priority | Requirement                                                                                                                                                                                                                                                                                |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-6.1  | M        | The page shows a featured event when one is published.                                                                                                                                                                                                                                     |
| FR-6.2  | M        | If no event is published, the featured area and the upcoming list show an explicit empty state, not a fake event.                                                                                                                                                                          |
| FR-6.3  | M        | Upcoming events are derived from typed event data and filtered against today’s local date.                                                                                                                                                                                                 |
| FR-6.4  | M        | Events display category, title, long date, time and venue.                                                                                                                                                                                                                                 |
| FR-6.5  | M        | The gallery offers “All” plus four categories (Christmas Uniform Launch, Anniversary Celebration, Choir & Church, Greetings) and filters 22 real photos without a page reload.                                                                                                             |
| FR-6.6  | M        | Filter state is exposed with `aria-pressed`; an empty category shows a recovery action.                                                                                                                                                                                                    |
| FR-6.7  | M        | Selecting a photo opens a modal lightbox with caption, category and position (no illustrative disclosure).                                                                                                                                                                                 |
| FR-6.8  | M        | The lightbox supports Escape, ArrowLeft/ArrowRight, previous/next controls and click-outside close.                                                                                                                                                                                        |
| FR-6.9  | M        | The lightbox traps Tab focus, locks body scroll, moves focus to Close on open and restores focus on close.                                                                                                                                                                                 |
| FR-6.10 | M        | All gallery photographs are supplied SAFAC photos with descriptive alt text/captions; no AI placeholder or illustrative disclosure remains.                                                                                                                                                |
| FR-6.11 | M        | Three self-hosted MP4 clips appear in a “Hear the choir” video gallery with neutral titles/descriptions, WebP posters, durations, native controls, `playsInline`, `preload="metadata"` and no autoplay; a note states clips have sound and no captions because no transcript was supplied. |
| FR-6.12 | M        | The withheld Talk with Doctor Wantim Mabel clips and excluded documents are not published anywhere on the site.                                                                                                                                                                            |

### 3.7 Invite SAFAC

| ID     | Priority | Requirement                                                                                                                 |
| ------ | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| FR-7.1 | M        | The page lists five occasion types the choir serves.                                                                        |
| FR-7.2 | M        | It states the 35,000 – 50,000 FCFA non-member service fee range and the factors that determine it.                          |
| FR-7.3 | M        | It states that transport is additional outside Buea Town / the Buea Deanery.                                                |
| FR-7.4 | M        | It states that qualifying member and patron occasions are free under Article XVIII.                                         |
| FR-7.5 | M        | It explains the four-step enquiry-to-celebration process.                                                                   |
| FR-7.6 | M        | The invitation form collects organiser, optional organisation, phone, email, occasion, date, location and optional details. |
| FR-7.7 | M        | The date may not be in the past; today is allowed.                                                                          |
| FR-7.8 | M        | The form states that submission does not confirm a booking.                                                                 |

### 3.8 Contact

| ID     | Priority | Requirement                                                                                      |
| ------ | -------- | ------------------------------------------------------------------------------------------------ |
| FR-8.1 | M        | The page provides the parish and town as the physical location.                                  |
| FR-8.2 | M        | Phone, email, WhatsApp and social rows show configured values or explicit placeholders.          |
| FR-8.3 | M        | The WhatsApp card only offers a chat button when a number is configured.                         |
| FR-8.4 | M        | The rehearsal schedule and caveat are shown.                                                     |
| FR-8.5 | M        | The contact form collects name, email, optional subject and a message of at least 10 characters. |
| FR-8.6 | M        | If no delivery channel exists, a notice explains the fallback before the visitor submits.        |
| FR-8.7 | M        | A configured map embed is shown; otherwise a Google Maps search link is offered.                 |
| FR-8.8 | M        | The page closes with the choir’s salutation.                                                     |

### 3.9 Constitution

| ID     | Priority | Requirement                                                                           |
| ------ | -------- | ------------------------------------------------------------------------------------- |
| FR-9.1 | M        | The page presents six key facts at a glance.                                          |
| FR-9.2 | M        | The full PDF can be downloaded or opened.                                             |
| FR-9.3 | M        | All 22 articles are listed with a plain-language summary and selected bullet points.  |
| FR-9.4 | M        | The page states that the PDF is authoritative and that the summary does not amend it. |
| FR-9.5 | M        | Governance on the About page links to this page.                                      |

### 3.10 Inquiry handling and delivery

| ID       | Priority | Requirement                                                                                                                                   |
| -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-10.1  | M        | All three forms share one submission pipeline and one status vocabulary.                                                                      |
| FR-10.2  | M        | Validation runs before any network call; the first invalid field receives focus.                                                              |
| FR-10.3  | M        | A hidden honeypot field is present; submissions that fill it are ignored without claiming delivery.                                           |
| FR-10.4  | M        | If `VITE_FORM_ENDPOINT` is set, the form POSTs JSON with a 15-second timeout.                                                                 |
| FR-10.5  | M        | “Received” is shown only after an HTTP 2xx response.                                                                                          |
| FR-10.6  | M        | If no endpoint but an email is configured, the site prepares a `mailto:` draft and states that nothing has been sent yet.                     |
| FR-10.7  | M        | If neither exists, the inquiry is stored in local storage (maximum 25 entries) and offered for copying; the UI states it was not transmitted. |
| FR-10.8  | M        | Every outcome offers a copy-message action and a reset action.                                                                                |
| FR-10.9  | M        | Network and endpoint failures show an error, do not mark the message sent, and preserve copyable text.                                        |
| FR-10.10 | M        | Every form links to the privacy notice.                                                                                                       |

**Status mapping**

| Condition                   | Status       | User-facing meaning                       |
| --------------------------- | ------------ | ----------------------------------------- |
| Idle                        | `idle`       | Nothing shown                             |
| Submitting                  | `submitting` | Button reads “Sending…”, disabled         |
| Endpoint 2xx                | `sent`       | “Received” — safe to claim delivery       |
| No endpoint, email present  | `email`      | Draft ready; user must send it            |
| No endpoint, no email       | `manual`     | Saved locally / copyable; not transmitted |
| Endpoint error or exception | `error`      | Failed; retry or copy                     |

### 3.11 SEO, metadata and sharing

| ID      | Priority | Requirement                                                           |
| ------- | -------- | --------------------------------------------------------------------- |
| FR-11.1 | M        | Each route sets a unique title and meta description.                  |
| FR-11.2 | M        | Each route sets a canonical URL, Open Graph and Twitter metadata.     |
| FR-11.3 | M        | The 404 route sets `noindex, nofollow`.                               |
| FR-11.4 | M        | The document includes Organization/MusicGroup structured data.        |
| FR-11.5 | M        | A sitemap and robots file are produced at build time.                 |
| FR-11.6 | M        | The site provides a 1200×630 social sharing image and a web manifest. |

### 3.12 Privacy

| ID      | Priority | Requirement                                                                                        |
| ------- | -------- | -------------------------------------------------------------------------------------------------- |
| FR-12.1 | M        | A privacy page explains what forms collect and how a message travels in the current configuration. |
| FR-12.2 | M        | It states that no analytics or advertising cookies are used.                                       |
| FR-12.3 | M        | It explains local storage and how to remove it.                                                    |
| FR-12.4 | M        | It notes that fonts and images are self-hosted.                                                    |

### 3.13 Error handling and resilience

| ID      | Priority | Requirement                                                                  |
| ------- | -------- | ---------------------------------------------------------------------------- |
| FR-13.1 | M        | A render error shows a branded recovery screen with reload and home actions. |
| FR-13.2 | M        | An unknown route shows a branded 404 with home and ministry actions.         |
| FR-13.3 | M        | A deep link on GitHub Pages returns the SPA shell rather than a host 404.    |
| FR-13.4 | M        | Images that fail to load do not block navigation or content.                 |
| FR-13.5 | S        | Loading images use lazy loading and async decoding except the hero.          |

### 3.14 Configuration and content administration

| ID      | Priority | Requirement                                                                                       |
| ------- | -------- | ------------------------------------------------------------------------------------------------- |
| FR-14.1 | M        | Contact channels, logo, map, site URL and form endpoint are configurable by environment variable. |
| FR-14.2 | M        | Missing configuration produces placeholders, not crashes.                                         |
| FR-14.3 | M        | Events, gallery photos, ministries, FAQs, values and articles live in typed content modules.      |
| FR-14.4 | M        | A new event added to `src/content/events.ts` appears on Home and Events automatically.            |
| FR-14.5 | M        | A new gallery photo added to `src/content/gallery.ts` appears in the gallery and filter counts.   |

### 3.15 Music Library

| ID       | Priority | Requirement                                                                                                                                                                                           |
| -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-15.1  | M        | `/music` is reachable from the header, footer and home page section and has its own title/description metadata.                                                                                       |
| FR-15.2  | M        | The page has a “Listen” card with native audio controls (`preload="metadata"`) for `Seigneur de la Danse` (shown as 1:47), an accessible label and a download link; no credits or dates are invented. |
| FR-15.3  | M        | The page shows the `I Believe in God` sheet-music image (By Tony Dieme · Key E · 4/4 Allegretto) with descriptive alt text and a link to open the full image.                                         |
| FR-15.4  | M        | The PDF catalogue lists 166 titles in A–Z order with page count, file size and an “Open PDF” link that opens in a new tab with `rel="noreferrer noopener"`.                                           |
| FR-15.5  | M        | Search input is labelled; filtering is client-side on title with case, accent and apostrophe tolerance, matches every term, and resets pagination.                                                    |
| FR-15.6  | M        | A `role="status"` line announces the number of titles found or that all 166 titles are shown; no-match shows a written empty state and a clear-search action.                                         |
| FR-15.7  | M        | The catalogue shows 24 cards initially; “Show N more” adds the next 24 up to the filtered total; when everything is shown the button disappears.                                                      |
| FR-15.8  | M        | PDFs, audio, videos and posters are self-hosted under `public/media/` and resolved through the Vite base path; raw uploads never ship.                                                                |
| FR-15.9  | M        | Exact duplicate PDFs, the five unrelated/private/non-PDF files and the unverified Doctor Wantim Mabel clips are excluded from the published library/assets.                                           |
| FR-15.10 | S        | The page states that sheet music and recordings remain the property of their respective creators and rights holders, and that titles come from supplied filenames.                                    |
| FR-15.11 | M        | A featured “Choir anthem” card presents `We See God's love in All we Do` (`SAFAC Buea Anthem`) with its supplied 3:07 MP3, two-page PDF open/download links, and credits/key read from the sheet.     |

---

## 4. External interface requirements

### 4.1 User interfaces

- Responsive, mobile-first layout with a maximum content width of 80 rem.
- Persistent 72 px header; footer with four columns on large screens.
- Consistent typography and colour tokens (see `docs/DESIGN_SYSTEM.md`).
- All interactive controls reachable and operable by keyboard, with visible focus.
- No carousels with auto-advance and no motion that cannot be reduced.

### 4.2 Hardware interfaces

None. The site uses standard browser APIs only.

### 4.3 Software interfaces

| Interface                  | Direction              | Contract                                                                    |
| -------------------------- | ---------------------- | --------------------------------------------------------------------------- |
| Static host (GitHub Pages) | inbound                | Serves `dist/` over HTTPS; unknown paths fall back to `404.html`            |
| Form endpoint              | outbound               | `POST` JSON, `Content-Type: application/json`, 2xx = accepted, 15 s timeout |
| Email client               | outbound               | `mailto:` link with encoded subject and body                                |
| Browser local storage      | local                  | Key `safac:inquiries`, JSON array, maximum 25 records                       |
| Clipboard API              | local                  | Copy generated message; `execCommand` fallback                              |
| Google Maps                | outbound (link/iframe) | Optional embed or search link; no API key                                   |

### 4.4 Communication protocols

- HTTPS for site delivery.
- HTTPS JSON POST for form endpoints.
- No WebSockets, polling, service workers or background sync.

---

## 5. Data requirements

### 5.1 Content entities

| Entity                | Fields                                                                    | Source                              |
| --------------------- | ------------------------------------------------------------------------- | ----------------------------------- |
| `SiteConfig`          | name, short, parish, town, motto, salutation, rehearsals, fees, documents | `src/content/site.ts`, Constitution |
| `Event`               | id, title, ISO date, time, venue, description, category, featured         | `src/content/events.ts`             |
| `GalleryPhoto`        | image key, category, caption, tall                                        | `src/content/gallery.ts`            |
| `Song`                | title, file, pages, bytes                                                 | `src/content/songs.ts`              |
| `AudioTrack`          | title, file, durationSeconds                                              | `src/content/songs.ts`              |
| `SheetMusicImage`     | title, detail, file                                                       | `src/content/songs.ts`              |
| `ChoirVideo`          | id, title, description, file, poster, duration                            | `src/content/videos.ts`             |
| `Ministry`            | id, short, title, text, points, image                                     | `src/content/ministry.ts`           |
| `ConstitutionArticle` | number, title, summary, points                                            | `src/content/constitution.ts`       |
| `Faq`                 | question, answer                                                          | `src/content/membership.ts`         |
| `Inquiry`             | kind, subject, labelled fields, reference, timestamp                      | Runtime only                        |

### 5.2 Validation rules

| Field               | Rule                                                   |
| ------------------- | ------------------------------------------------------ |
| Name / organiser    | Non-empty after trimming                               |
| Email               | `local@domain.tld`, at least two characters in the TLD |
| Phone / WhatsApp    | At least 8 digits after removing non-digits            |
| Membership interest | One of `regular`, `alumni`                             |
| Occasion            | One of the five published occasions                    |
| Event date          | Valid `YYYY-MM-DD`, not before today (local time)      |
| Location            | Non-empty after trimming                               |
| Contact message     | At least 10 characters after trimming                  |
| Honeypot            | Must remain empty                                      |

### 5.3 Storage and retention

- No server-side storage is owned by this project.
- If a form endpoint is configured, the endpoint provider’s retention applies.
- The local fallback keeps up to 25 inquiries in the visitor’s browser until the
  visitor clears site data.
- No cookies are set by the application.

### 5.4 Data integrity rules

- A fee or policy statement must cite the Constitution article in the content
  documentation.
- Officer names, founding dates and event dates must not be inferred.
- Media titles/captions/credits must not add facts beyond the supplied files;
  raw uploads and excluded media must not appear in Git or `dist/`.
- An inquiry is never displayed as “received” without a backend confirmation.

---

## 6. Non-functional requirements

### 6.1 Performance

| ID      | Priority | Requirement                                                                                       |
| ------- | -------- | ------------------------------------------------------------------------------------------------- |
| NFR-P.1 | M        | Production build has no runtime dependency on third-party font or image CDNs.                     |
| NFR-P.2 | M        | Images are served as WebP at display-appropriate dimensions with total image weight under 1.5 MB. |
| NFR-P.3 | S        | Initial JS bundle (gzipped) stays under 250 KB; CSS under 35 KB.                                  |
| NFR-P.4 | S        | LCP ≤ 2.5 s on a mid-range mobile connection; CLS ≤ 0.1.                                          |
| NFR-P.5 | M        | Below-the-fold images use `loading="lazy"` and `decoding="async"`.                                |
| NFR-P.6 | M        | Only the hero uses eager/high-priority loading.                                                   |

### 6.2 Accessibility

| ID       | Priority | Requirement                                                                                           |
| -------- | -------- | ----------------------------------------------------------------------------------------------------- |
| NFR-A.1  | M        | Target WCAG 2.2 Level AA for structure, contrast, focus and operation.                                |
| NFR-A.2  | M        | All functionality is operable by keyboard, including menu, gallery and lightbox.                      |
| NFR-A.3  | M        | Focus is visible on every interactive element.                                                        |
| NFR-A.4  | M        | A skip link bypasses repeated navigation.                                                             |
| NFR-A.5  | M        | Landmarks (`header`, `nav`, `main`, `footer`, `address`) and heading order are meaningful.            |
| NFR-A.6  | M        | Form labels are programmatically associated; errors are linked with `aria-describedby` and announced. |
| NFR-A.7  | M        | Decorative images have empty alt text; informative images have descriptive alt text.                  |
| NFR-A.8  | M        | `prefers-reduced-motion` disables entrance and fade animations.                                       |
| NFR-A.9  | M        | Text contrast meets 4.5:1 for body copy and 3:1 for large text.                                       |
| NFR-A.10 | S        | Touch targets are at least 44×44 px where practical.                                                  |

### 6.3 Security and privacy

| ID      | Priority | Requirement                                                                     |
| ------- | -------- | ------------------------------------------------------------------------------- |
| NFR-S.1 | M        | No secret keys are embedded in the client.                                      |
| NFR-S.2 | M        | No use of `dangerouslySetInnerHTML`; React escapes all content.                 |
| NFR-S.3 | M        | External links use `rel="noreferrer noopener"` and open in a new tab.           |
| NFR-S.4 | M        | Honeypot and validation reduce automated form abuse.                            |
| NFR-S.5 | M        | Form data is sent only to the configured endpoint or the visitor’s mail client. |
| NFR-S.6 | M        | Dependencies are pinned by lockfile and monitored by Dependabot.                |

### 6.4 Reliability and maintainability

| ID      | Priority | Requirement                                                             |
| ------- | -------- | ----------------------------------------------------------------------- |
| NFR-M.1 | M        | TypeScript runs in strict mode with no unused locals or parameters.     |
| NFR-M.2 | M        | ESLint and Prettier checks pass in CI.                                  |
| NFR-M.3 | M        | Unit tests cover validation, event filtering and inquiry serialisation. |
| NFR-M.4 | M        | A single command builds the production site.                            |
| NFR-M.5 | M        | Every non-obvious decision is documented in `docs/adr/`.                |
| NFR-M.6 | M        | Content is typed; adding malformed content fails the build.             |

### 6.5 Portability and compatibility

| ID      | Priority | Requirement                                                                                                     |
| ------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| NFR-C.1 | M        | The build is a folder of static files deployable to GitHub Pages, Netlify, Cloudflare Pages or an object store. |
| NFR-C.2 | M        | The base path adapts automatically for GitHub Actions.                                                          |
| NFR-C.3 | S        | Supports the last two major versions of Chrome, Edge, Firefox and Safari.                                       |

### 6.6 Localisation

English only in v1. Copy is written in British/Cameroonian English, with FCFA
amounts and Buea place names. The content layer isolates strings so future
translation is possible, but no i18n framework is included.

---

## 7. System behaviour

### 7.1 Route resolution

```mermaid
stateDiagram-v2
  [*] --> Home
  Home --> About
  Home --> Ministry
  Home --> Membership
  Home --> Events
  Home --> Invite
  Home --> Contact
  About --> Constitution
  Constitution --> Membership
  Membership --> Contact
  Invite --> Contact
  Events --> Invite
  About --> NotFound: unknown path
```

The router uses `BrowserRouter` with a base path derived from Vite’s `BASE_URL`.
The build emits a shell copy for every known route, so deep links such as
`/membership#alumni` return HTTP 200; `404.html` covers unknown paths.

### 7.2 Inquiry submission sequence

```mermaid
sequenceDiagram
  actor V as Visitor
  participant F as Form
  participant H as useInquiryForm
  participant S as submitInquiry
  participant E as Endpoint
  participant M as Mail client

  V->>F: Submit
  F->>F: Honeypot check
  F->>H: validate(values)
  alt invalid
    H-->>F: errors + focus first
  else valid
    H->>S: kind, subject, labelled fields
    alt endpoint configured
      S->>E: POST JSON (15 s)
      alt 2xx
        E-->>S: ok
        S-->>H: sent
        H-->>V: "Received"
      else failure
        S-->>H: fall through
      end
    end
    alt email configured
      S-->>H: email + mailto
      H-->>V: "Open email app" (not sent yet)
    else no channel
      S->>S: save up to 25 in localStorage
      S-->>H: manual + reference
      H-->>V: "Saved on this device / copy"
    end
  end
```

Note: if an endpoint is configured but fails, the implementation currently
falls through to email or manual rather than returning an error. The status will
therefore be `email` or `manual`; the error state applies to unexpected
exceptions in the pipeline. This is intentional: the visitor’s text is never
lost. See ADR-0004.

### 7.3 Gallery filtering and lightbox

1. The visitor selects a category; `aria-pressed` updates and the list filters
   from the static `PHOTOS` array.
2. Selecting a photo sets its index within the filtered list.
3. The lightbox saves the previously focused element, focuses Close, locks
   scroll and listens for keyboard input.
4. Arrow keys wrap within the filtered list; Escape closes; focus returns.

### 7.4 Music library search and pagination

1. `filterSongs(SONGS, query)` normalises the query (NFD, strips accents and
   apostrophes, lowercases) and requires every term to appear in the normalised
   title.
2. The input updates `query`; the filter is computed from `useDeferredValue` and
   pagination resets to the first 24 results.
3. The status line announces either the result count or “Showing all 166 titles,
   A to Z”.
4. “Show N more” increases the visible limit by 24; clearing the query or using
   the empty-state action resets search and pagination.

### 7.5 Empty and error states

| Situation                  | Behaviour                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| No events                  | Featured area and upcoming list state that nothing is announced; contact/invite links remain |
| Empty gallery category     | Message plus “View all photographs”                                                          |
| No songs match search      | Written empty state plus “Clear search” action                                               |
| Missing phone/email/social | Dashed placeholder with “to be added”                                                        |
| Missing WhatsApp           | Explanatory dashed box instead of a dead button                                              |
| Missing map                | Search link fallback                                                                         |
| Form with no channel       | Warning notice, copy action, local storage                                                   |
| Render exception           | Branded recovery screen                                                                      |
| Unknown route              | Branded 404, `noindex`                                                                       |

---

## 8. Traceability matrix

| Requirement area    | Primary implementation                                                                                      | Verification                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| FR-1 shell/nav      | `SiteLayout`, `SiteHeader`, `SiteFooter`, `ScrollManager`                                                   | Manual keyboard test; route smoke test |
| FR-2 home           | `pages/HomePage.tsx`, `content/home.ts`                                                                     | Content review; visual QA              |
| FR-3 about          | `pages/AboutPage.tsx`, `content/about.ts`, `officers.ts`                                                    | Constitution review                    |
| FR-4 ministry       | `pages/MinistryPage.tsx`, `content/ministry.ts`                                                             | Content review; anchor test            |
| FR-5 membership     | `pages/MembershipPage.tsx`, `MembershipForm`, `content/membership.ts`                                       | Form validation test; content review   |
| FR-6 events/gallery | `EventsPage`, `UpcomingEvents`, `Gallery`, `Lightbox`, `VideoGallery`, `content/videos.ts`, `lib/events.ts` | Unit tests + keyboard/browser QA       |
| FR-7 invite         | `InvitePage`, `InviteForm`, `content/invite.ts`                                                             | Date validation test; content review   |
| FR-8 contact        | `ContactPage`, `ContactForm`                                                                                | Channel fallback test                  |
| FR-9 constitution   | `ConstitutionPage`, `content/constitution.ts`                                                               | Article coverage review                |
| FR-10 inquiries     | `useInquiryForm`, `submitInquiry`, `FormStatusNotice`                                                       | Unit tests + manual modes              |
| FR-11 SEO           | `useDocumentMeta`, `index.html`, `postbuild.mjs`                                                            | Build inspection; share preview        |
| FR-12 privacy       | `PrivacyPage`                                                                                               | Content review                         |
| FR-13 resilience    | `ErrorBoundary`, `NotFoundPage`, `404.html`                                                                 | Manual deep-link test                  |
| FR-14 config        | `content/site.ts`, `.env.example`                                                                           | Build with/without values              |
| FR-15 music library | `MusicPage`, `content/songs.ts`, `lib/media.ts`, `public/media/`                                            | Unit tests + browser QA                |
| NFR-A accessibility | Components + CSS                                                                                            | Axe/Lighthouse + keyboard QA           |
| NFR-P performance   | Vite build, local assets                                                                                    | Lighthouse + bundle report             |

---

## 9. Acceptance and verification

### 9.1 Definition of done

A release is acceptable when:

1. `npm ci` succeeds from a clean checkout.
2. `npm run lint`, `npm run typecheck`, `npm run test` and `npm run build` pass.
3. All routes render at 280 px, 768 px and 1440 px without horizontal scroll; the
   280–2560 px range is regression-checked for media-heavy pages.
4. Keyboard-only navigation can reach and operate every control.
5. Forms behave correctly in all three delivery configurations.
6. No page states a fact that is not in the Constitution or not supplied by the
   choir.
7. The Constitution PDF opens from the footer and the Constitution page.
8. Deep links work on the deployed GitHub Pages URL.
9. Lighthouse accessibility is ≥ 95 and best-practices ≥ 95 on the home page.
10. `docs/CONTENT.md` lists every remaining placeholder and `docs/media-manifest.md`
    matches the published media; no excluded/private media appears in `dist/`.

### 9.2 Manual test scripts

| Script                | Steps                                                                     | Expected                                                                      |
| --------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| MT-01 Mobile menu     | 375 px, open menu, press Escape                                           | Menu opens with focus inside; Escape closes and returns focus to the button   |
| MT-02 Deep link       | Visit `/membership#alumni` on the deployed site                           | Alumni card visible; page does not 404                                        |
| MT-03 Gallery         | Filter “Anniversary Celebration” (10 photos), open photo, press →, Escape | Filtered image opens; next image shown; focus returns to thumbnail            |
| MT-14 Music library   | Search `sanctus`/`popes gloria`/no match, show more, play audio           | 12 results / accent+apostrophe match / empty state; 24→48; audio plays        |
| MT-15 Video gallery   | Play each of 3 clips, check posters, no autoplay                          | All play; metadata-only preload; no-caption note shown; excluded clips absent |
| MT-16 Media integrity | Build and check `dist/media/` + `git check-ignore media-source`           | All 166 PDFs/2 MP3/3 MP4/3 posters resolve; raw/excluded media absent         |
| MT-04 Form validation | Submit empty membership form                                              | First invalid field focused; errors announced; no network request             |
| MT-05 Endpoint mode   | Configure endpoint, submit valid form                                     | Button disabled while sending; success only on 2xx                            |
| MT-06 Mail mode       | Clear endpoint, set email, submit                                         | Mail draft returned; UI states nothing sent yet                               |
| MT-07 Manual mode     | Clear all channels, submit                                                | Warning shown; reference; copy works; local storage contains entry            |
| MT-08 404             | Visit `/unknown` on deployment                                            | Branded 404 with working links                                                |
| MT-09 Reduced motion  | Enable OS reduced motion, reload                                          | No entrance/fade transitions; content immediately visible                     |
| MT-10 Placeholders    | Build without env values                                                  | Contact rows show “to be added”; no fake links                                |

### 9.3 Automated tests (planned and implemented)

| Test file                       | Covers                                            |
| ------------------------------- | ------------------------------------------------- |
| `src/lib/validation.test.ts`    | Email, phone, local date, future-date comparison  |
| `src/lib/events.test.ts`        | Upcoming/past filtering, sorting, date formatting |
| `src/lib/submitInquiry.test.ts` | Serialisation and reference format                |
| `src/lib/media.test.ts`         | Song search, diacritics/apostrophes, formatting   |

---

## 10. Risks and mitigations

| Risk                                                             | Likelihood | Impact | Mitigation                                                                                                |
| ---------------------------------------------------------------- | ---------- | ------ | --------------------------------------------------------------------------------------------------------- |
| Choir never supplies contact channels                            | Medium     | High   | Prominent launch blocker in `docs/CONTENT.md`; fallback never pretends to deliver                         |
| Real photos/videos published without confirmed consent or rights | Medium     | High   | Media supplied by choir; consent/rights tracked in `CONTENT.md` §7; takedown path; NOTICE reserves rights |
| Private/unrelated upload accidentally published                  | Low        | High   | Raw files kept in gitignored `media-source/`; curation manifest; integrity check in QA                    |
| Constitution changes                                             | Low        | Medium | Single content module; article mapping in `docs/CONTENT.md`                                               |
| Form spam after endpoint setup                                   | Medium     | Medium | Honeypot, endpoint provider spam controls, documented                                                     |
| GitHub Pages base-path regression                                | Low        | High   | Workflow sets `GITHUB_ACTIONS`; deep-link test in release checklist                                       |
| Content drift from Constitution                                  | Medium     | High   | Content review checklist; source mapping table                                                            |
| Contact details published by mistake                             | Low        | High   | `.env.local` ignored; configuration documented                                                            |
| Browser storage unavailable                                      | Low        | Low    | Copy fallback; UI states message was not persisted                                                        |

---

## 11. Future work

- Event detail pages and an `.ics` calendar feed once dates are supplied.
- Written media-consent register, captions/transcripts for clips, and more audio
  recordings with credits once supplied.
- A verified officer directory.
- French translation.
- A lightweight CMS or GitHub-based content editor for non-technical editors.
- Online dues payment and receipts (requires finance and privacy work).
- A real inbox integration with delivery confirmation and spam controls.
- Analytics only if the choir adopts a privacy-respecting policy.

---

## 12. Appendices

### 12.1 Route map

| Path               | Page             | Indexable |
| ------------------ | ---------------- | --------- |
| `/`                | Home             | Yes       |
| `/about`           | About            | Yes       |
| `/ministry`        | Our Ministry     | Yes       |
| `/membership`      | Membership       | Yes       |
| `/events`          | Events & Gallery | Yes       |
| `/music`           | Music Library    | Yes       |
| `/invite`          | Invite SAFAC     | Yes       |
| `/contact`         | Contact          | Yes       |
| `/constitution`    | Constitution     | Yes       |
| `/privacy`         | Privacy          | Yes       |
| `/404` and unknown | Not found        | No        |

### 12.2 Environment variables

| Variable               | Required | Effect when empty                                       |
| ---------------------- | -------- | ------------------------------------------------------- |
| `VITE_SITE_URL`        | No       | Falls back to the deployed origin                       |
| `VITE_LOGO_URL`        | No       | Uses bundled official emblem                            |
| `VITE_FORM_ENDPOINT`   | No       | Email or local fallback                                 |
| `VITE_CONTACT_EMAIL`   | No       | Email rows show placeholders; mail fallback unavailable |
| `VITE_CONTACT_PHONE`   | No       | Phone row shows placeholder                             |
| `VITE_WHATSAPP_NUMBER` | No       | WhatsApp card shows explanation                         |
| `VITE_FACEBOOK_URL`    | No       | Dashed social placeholder                               |
| `VITE_YOUTUBE_URL`     | No       | Defaults to `@SAFACBueatown` channel                    |
| `VITE_INSTAGRAM_URL`   | No       | Dashed social placeholder                               |
| `VITE_TIKTOK_URL`      | No       | Defaults to `@safac101` profile                         |
| `VITE_MAPS_EMBED_URL`  | No       | Maps search fallback                                    |

### 12.3 Content source map

| Site claim                                                    | Source                                                                                                                                   |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Official name, abbreviation, motto, salutation                | Constitution Articles I–II                                                                                                               |
| Five aims                                                     | Constitution Article III                                                                                                                 |
| Membership categories, observation period, fees, alumni terms | Constitution Article IV                                                                                                                  |
| Executive offices and duties                                  | Constitution Articles VI–VII                                                                                                             |
| Terms, elections, General Assembly, quorum                    | Constitution Articles V, VIII, IX                                                                                                        |
| Rehearsal days and times                                      | Constitution Article XXI                                                                                                                 |
| Invitation fee range and transport                            | Constitution Articles XVIII–XIX                                                                                                          |
| Parish and town                                               | Design copy supplied by the choir                                                                                                        |
| Ministry descriptions                                         | Approved design copy, consistent with the aims                                                                                           |
| Values and vision                                             | Editorial interpretation; vision explicitly labelled                                                                                     |
| Photographs and videos                                        | Supplied by the choir (Dec 2026); captions describe visible content only                                                                 |
| Song PDFs, audio and sheet-music image                        | Supplied song collection plus choir anthem; 166 deduplicated PDFs; private/unrelated files excluded; details in `docs/media-manifest.md` |

### 12.4 Change control

Changes to requirements are recorded in the pull request that implements them
and summarised in `CHANGELOG.md`. Changes to the Constitution require a content
review of `src/content/constitution.ts`, `about.ts`, `membership.ts`,
`invite.ts` and `site.ts`, plus an update to this document’s source map.
