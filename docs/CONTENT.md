# Content

**Purpose:** Record where every claim on the site comes from, how to edit it, and
what is still missing.

**Rule:** No fact is invented. A missing value is a placeholder or is omitted.
The Constitution is authoritative. See `docs/SRS.md` §2.5.

---

## 1. Where content lives

| File                          | Contains                                                                                              | Edit when                        |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------- |
| `src/content/site.ts`         | Name, parish, town, motto, salutation, navigation, contact configuration, fees, rehearsals, documents | Identity, contact or fee changes |
| `src/content/home.ts`         | Identity threads, the five aims, activity tiles, Roman numerals                                       | Home page messaging              |
| `src/content/about.ts`        | Mission, vision, values, identity rows, governance facts                                              | About page                       |
| `src/content/officers.ts`     | The eleven Executive Committee offices and duties                                                     | Governance structure changes     |
| `src/content/ministry.ts`     | Six ministries with points and images                                                                 | Ministry descriptions            |
| `src/content/membership.ts`   | Membership categories, offers, five steps, commitments, FAQs                                          | Membership policy changes        |
| `src/content/invite.ts`       | Occasions, terms, next steps                                                                          | Invitation policy changes        |
| `src/content/events.ts`       | Event type and `EVENTS` array                                                                         | A date is announced              |
| `src/content/gallery.ts`      | Categories, `PHOTOS`, video categories                                                                | New photographs                  |
| `src/content/constitution.ts` | Key facts and 22 article summaries                                                                    | The Constitution is amended      |
| `src/content/images.ts`       | Image imports, alt text, illustrative flag                                                            | A photograph is replaced         |

Components never contain policy, fees, dates or names. If you find yourself
typing “FCFA” inside a component, stop and move it to `site.ts`.

---

## 2. Content source map

| Claim                                                         | Source                       | Notes                                                                                             |
| ------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| Official name, abbreviation                                   | Constitution Articles I–II   | “St. Francis of Assisi Choir”, “SAFAC”                                                            |
| Motto                                                         | Constitution Article II      | Peace, Goodness, Fraternity                                                                       |
| Salutation                                                    | Constitution Article II      | “I will use my voice to praise the Lord”                                                          |
| Five aims                                                     | Constitution Article III     | Reproduced in substance on Home, About and SRS                                                    |
| Membership categories, observation period, fees, alumni terms | Constitution Article IV      | 500 / 300 / 100 FCFA; alumni 5,000 FCFA; ≥1 month observation; distant members ≥5 activities/year |
| Executive offices and duties                                  | Constitution Articles VI–VII | Eleven offices; names not published                                                               |
| Terms, elections, General Assembly, quorum                    | Articles V, VIII, IX         | Two years, December, three per year, 60% quorum                                                   |
| Rehearsal days and times                                      | Constitution Article XXI     | Mondays 3 PM, Saturdays 4 PM, may change                                                          |
| Invitation fee range, transport, free occasions               | Articles XVIII–XIX           | 35,000–50,000 FCFA; transport extra outside Buea Deanery                                          |
| Constitution review cycle                                     | Article XXII                 | Every two years                                                                                   |
| Parish and town                                               | Supplied with the design     | St. Anthony of Padua Parish, Buea Town                                                            |
| Ministry descriptions                                         | Approved design copy         | Consistent with Article III aims                                                                  |
| Values, identity threads                                      | Editorial                    | Derived from the aims and motto                                                                   |
| Vision statement                                              | Editorial                    | **Labelled on-page** as an aspirational reading, not constitutional wording                       |
| Events                                                        | `EVENTS` (currently empty)   | Must be supplied by the choir                                                                     |
| Photographs                                                   | Illustrative placeholders    | **Not SAFAC**; labelled everywhere                                                                |

If a future change to the Constitution conflicts with this table, the
Constitution wins and this table is updated in the same pull request.

---

## 3. Editorial rules

- **British/Cameroonian English:** organised, programme, colour, honour,
  fellowship, FCFA.
- **No superlatives:** “the best choir in Buea” is unverifiable and off-limits.
- **No promises:** “may be invited”, “subject to availability”, “does not confirm
  a booking”.
- **No invented numbers:** no member counts, years founded, number of Masses
  sung or recordings made.
- **No invented names:** officers, patrons, priests or members are not named
  unless supplied and verified.
- **Dates are ISO in data, long-form in UI.** `2027-01-05` becomes “Tuesday, 5
  January 2027”.
- **Religious language is natural, not performative.** The site is Catholic
  because the choir is; it does not need to prove it in every paragraph.
- **Empty states are written, not hidden.** “No upcoming events announced yet.”
  is better than an imaginary event.

---

## 4. Placeholder register

Everything below is intentionally missing. Each item is visible to visitors as
either a placeholder or an honest empty state.

The full asset request — photographs, video, audio, documents, text and decisions
needed from the choir — is in [`docs/PROGRESS.md`](PROGRESS.md) §4.

| #    | Item                       | Where it appears                                               | How to supply                                                              | Launch blocker                        |
| ---- | -------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------- |
| P-1  | Official emblem            | Header, footer, About, 404 (`Emblem` falls back to a monogram) | `VITE_LOGO_URL`                                                            | Yes                                   |
| P-2  | Email address              | Contact rows, mail fallback                                    | `VITE_CONTACT_EMAIL`                                                       | Yes                                   |
| P-3  | Phone number               | Contact rows                                                   | `VITE_CONTACT_PHONE`                                                       | Yes                                   |
| P-4  | WhatsApp number            | Contact card, form fallbacks                                   | `VITE_WHATSAPP_NUMBER` (digits only)                                       | Recommended                           |
| P-5  | Facebook URL               | Contact, footer                                                | `VITE_FACEBOOK_URL`                                                        | No                                    |
| P-6  | YouTube URL                | Contact, footer                                                | `VITE_YOUTUBE_URL`                                                         | No                                    |
| P-7  | Instagram URL              | Contact, footer                                                | `VITE_INSTAGRAM_URL`                                                       | No                                    |
| P-8  | Map embed                  | Contact page                                                   | `VITE_MAPS_EMBED_URL`                                                      | No                                    |
| P-9  | Form endpoint              | All three forms                                                | `VITE_FORM_ENDPOINT`                                                       | Yes (or email)                        |
| P-10 | Events                     | Home, Events                                                   | `src/content/events.ts`                                                    | No                                    |
| P-11 | Official photographs       | Home, About, Ministry, Events, gallery                         | Replace files in `src/assets/images/`, update `images.ts` and `gallery.ts` | Yes, before presenting as documentary |
| P-12 | Officer names              | About (not rendered)                                           | `src/content/officers.ts` only if a verified list is supplied              | No                                    |
| P-13 | Founding year              | Not rendered (`SITE.founded` is `null`)                        | `SITE.founded`                                                             | No                                    |
| P-14 | Video recordings           | Events video section                                           | Future work                                                                | No                                    |
| P-15 | Social handles beyond URLs | —                                                              | Not applicable                                                             | No                                    |

Readiness for launch: the site is **content-complete but not contact-complete**.
At minimum P-1, P-2 or P-4, and P-9 (or P-2 for mail fallback) are needed before
it should be promoted as a way to reach the choir.

---

## 5. How to make common edits

### Change a fee

Edit `FEES` in `src/content/site.ts`. The values flow to Membership, Invite and
the Constitution page. Check the Constitution first and update
`CONSTITUTION_KEY_FACTS` if the article summary also mentions the figure.

### Add an event

```ts
// src/content/events.ts
export const EVENTS: SafacEvent[] = [
  {
    id: 'christmas-2026',
    title: 'Christmas Vigil Mass',
    date: '2026-12-24', // ISO, local date
    time: '8:00 PM',
    venue: 'St. Anthony of Padua Parish, Buea Town',
    description: 'The choir leads the music for the vigil Mass.',
    category: 'Liturgical Celebration',
    featured: true,
  },
]
```

Upcoming events are filtered automatically; past events disappear from the Home
preview and the Events page once their date passes.

### Add a photograph

1. Export a WebP (landscape 3:2 for tiles, portrait 4:5 for editorial).
2. Save it in `src/assets/images/`.
3. Import it in `src/content/images.ts` and add alt text that describes the scene.
4. Add a `PHOTOS` entry in `src/content/gallery.ts` using an existing category.
5. If it is an official SAFAC photograph, update `NOTICE.md` and remove a
   disclosure only when no illustrative image remains.

### Change contact details

Prefer environment variables (`.env.local` locally, repository variables in
GitHub). Do not commit real numbers or addresses to the repository unless the
choir explicitly wants them public in source.

---

## 6. Review checklist for content changes

- [ ] Every new number, date, name or policy traces to the Constitution or a
      written instruction from the choir.
- [ ] Placeholders are still visibly placeholders.
- [ ] No page implies a form was delivered when it was not.
- [ ] Alt text describes the image, not the choir.
- [ ] The illustrative-image disclosure still matches the imagery in use.
- [ ] `docs/SRS.md` §12.3 and this document are updated if a source changed.
- [ ] `npm run test` and `npm run build` pass.
