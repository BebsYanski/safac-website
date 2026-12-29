# Content

**Purpose:** Record where every claim on the site comes from, how to edit it, and
what is still missing.

**Rule:** No fact is invented. A missing value is a placeholder or is omitted.
The Constitution is authoritative. See `docs/SRS.md` §2.5.

---

## 1. Where content lives

| File                          | Contains                                                                                                                                 | Edit when                                |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `src/content/site.ts`         | Name, parish, town, motto, salutation, navigation, contact configuration, social profiles, YouTube playlist, fees, rehearsals, documents | Identity, contact, social or fee changes |
| `src/content/home.ts`         | Identity threads, the five aims, activity tiles, Roman numerals                                                                          | Home page messaging                      |
| `src/content/about.ts`        | Mission, vision, values, identity rows, governance facts                                                                                 | About page                               |
| `src/content/officers.ts`     | The eleven Executive Committee offices and duties                                                                                        | Governance structure changes             |
| `src/content/ministry.ts`     | Six ministries with points and images                                                                                                    | Ministry descriptions                    |
| `src/content/membership.ts`   | Membership categories, offers, five steps, commitments, FAQs                                                                             | Membership policy changes                |
| `src/content/invite.ts`       | Occasions, terms, next steps                                                                                                             | Invitation policy changes                |
| `src/content/events.ts`       | Event type and `EVENTS` array                                                                                                            | A date is announced                      |
| `src/content/gallery.ts`      | Gallery categories and `PHOTOS`                                                                                                          | New photographs                          |
| `src/content/constitution.ts` | Key facts and 22 article summaries                                                                                                       | The Constitution is amended              |
| `src/content/images.ts`       | Image imports and descriptive alt text                                                                                                   | A photograph is replaced                 |
| `src/content/videos.ts`       | Video titles, descriptions, files, posters, durations                                                                                    | A clip is added or replaced              |
| `src/content/songs.ts`        | Song/anthem PDF titles, files, page counts, sizes, audio tracks, anthem data and sheet-music image                                       | The music library changes                |

Components never contain policy, fees, dates or names. If you find yourself
typing “FCFA” inside a component, stop and move it to `site.ts`.

---

## 2. Content source map

| Claim                                                         | Source                                | Notes                                                                                                                                             |
| ------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Official name, abbreviation                                   | Constitution Articles I–II            | “St. Francis of Assisi Choir”, “SAFAC”                                                                                                            |
| Motto                                                         | Constitution Article II               | Peace, Goodness, Fraternity                                                                                                                       |
| Salutation                                                    | Constitution Article II               | “I will use my voice to praise the Lord”                                                                                                          |
| Five aims                                                     | Constitution Article III              | Reproduced in substance on Home, About and SRS                                                                                                    |
| Membership categories, observation period, fees, alumni terms | Constitution Article IV               | 500 / 300 / 100 FCFA; alumni 5,000 FCFA; ≥1 month observation; distant members ≥5 activities/year                                                 |
| Executive offices and duties                                  | Constitution Articles VI–VII          | Eleven offices; names not published                                                                                                               |
| Terms, elections, General Assembly, quorum                    | Articles V, VIII, IX                  | Two years, December, three per year, 60% quorum                                                                                                   |
| Rehearsal days and times                                      | Constitution Article XXI              | Mondays 3 PM, Saturdays 4 PM, may change                                                                                                          |
| Invitation fee range, transport, free occasions               | Articles XVIII–XIX                    | 35,000–50,000 FCFA; transport extra outside Buea Deanery                                                                                          |
| Constitution review cycle                                     | Article XXII                          | Every two years                                                                                                                                   |
| Parish and town                                               | Supplied with the design              | St. Anthony of Padua Parish, Buea Town                                                                                                            |
| Ministry descriptions                                         | Approved design copy                  | Consistent with Article III aims                                                                                                                  |
| Values, identity threads                                      | Editorial                             | Derived from the aims and motto                                                                                                                   |
| Vision statement                                              | Editorial                             | **Labelled on-page** as an aspirational reading, not constitutional wording                                                                       |
| Events                                                        | `EVENTS` (currently empty)            | Must be supplied by the choir                                                                                                                     |
| Photographs                                                   | Supplied by the choir (Dec 2026)      | Real SAFAC imagery, curated to 23 WebP files; captions describe only what is visible; consent confirmation still recommended                      |
| Videos                                                        | Supplied by the choir (Dec 2026)      | Three excerpts from the Christmas uniform launch footage; neutral titles/descriptions; no transcript supplied                                     |
| Audio recordings                                              | Supplied by the choir/song collection | `Seigneur de la Danse` (1:47, MP3); `We See God's love in All we Do` (SAFAC Buea Anthem, 3:07, MP3). No unprinted credits or dates invented       |
| Sheet music and songbook PDFs                                 | Supplied by the choir/song collection | 166 deduplicated files (165 collection titles + the anthem sheet); titles from supplied filenames/visible sheet; private/unrelated files excluded |
| Sheet-music image                                             | Supplied song collection              | `I Believe in God` (visible text: By Tony Dieme, Key E, 4/4 Allegretto)                                                                           |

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

## 4. Placeholder and confirmation register

Missing items are intentionally visible to visitors as placeholders or honest
empty states. Media supplied by the choir in December 2026 is now published;
where written consent or rights confirmation is still advisable, it is flagged
here and in `docs/PROGRESS.md`.

The full asset request — contact details, documents, text and decisions still
needed from the choir — is in [`docs/PROGRESS.md`](PROGRESS.md) §4.

| #    | Item                       | Where it appears                        | How to supply                                                                                   | Launch blocker                   |
| ---- | -------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------- |
| P-1  | Official emblem            | Header, footer, About, 404              | Supplied and bundled (`src/assets/images/safac-emblem.webp`); `VITE_LOGO_URL` optional override | No — resolved                    |
| P-2  | Email address              | Contact rows, mail fallback             | `VITE_CONTACT_EMAIL`                                                                            | Yes                              |
| P-3  | Phone number               | Contact rows                            | `VITE_CONTACT_PHONE`                                                                            | Yes                              |
| P-4  | WhatsApp number            | Contact card, form fallbacks            | `VITE_WHATSAPP_NUMBER` (digits only)                                                            | Recommended                      |
| P-5  | Facebook URL               | Contact, footer                         | `VITE_FACEBOOK_URL`                                                                             | No                               |
| P-6  | YouTube URL                | Contact, footer, Music                  | Default `https://www.youtube.com/@SAFACBueatown`; `VITE_YOUTUBE_URL` optional override          | No — resolved                    |
| P-7  | Instagram URL              | Contact, footer                         | `VITE_INSTAGRAM_URL`                                                                            | No                               |
| P-8  | Map embed                  | Contact page                            | `VITE_MAPS_EMBED_URL`                                                                           | No                               |
| P-9  | Form endpoint              | All three forms                         | `VITE_FORM_ENDPOINT`                                                                            | Yes (or email)                   |
| P-10 | Events                     | Home, Events                            | `src/content/events.ts`                                                                         | No                               |
| P-11 | Official photographs       | Home, About, Ministry, Events, gallery  | Supplied: 22 curated gallery photos + dedicated hero (23 WebP files in `src/assets/images/`)    | Consent confirmation recommended |
| P-12 | Officer names              | About (not rendered)                    | `src/content/officers.ts` only if a verified list is supplied                                   | No                               |
| P-13 | Founding year              | Not rendered (`SITE.founded` is `null`) | `SITE.founded`                                                                                  | No                               |
| P-14 | Video recordings           | Events & Gallery video section          | Supplied: three excerpts from Christmas uniform launch footage (`src/content/videos.ts`)        | Consent confirmation recommended |
| P-15 | Social handles beyond URLs | —                                       | Not applicable                                                                                  | No                               |
| P-16 | Media consent and rights   | Not displayed; project records          | Written confirmation for identifiable members and for third-party song/recording rights         | Recommended before promotion     |
| P-17 | Video captions/transcript  | Events & Gallery video note             | Supply text/transcript to add captions or update the note                                       | No                               |
| P-18 | TikTok profile             | Contact, footer                         | Default `https://www.tiktok.com/@safac101`; `VITE_TIKTOK_URL` optional override                 | No — resolved                    |

Readiness for launch: the site is **media-rich and content-complete but not
contact-complete**. At minimum P-2 or P-4, and P-9 (or P-2 for mail fallback)
are needed before it should be promoted as a way to reach the choir.
Media consent and rights confirmation (P-16) is recommended before active
promotion; excluded media is listed in §7.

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

1. Keep the raw original in the gitignored `media-source/` folder, not `public/`.
2. Check consent/permission for identifiable people, then export an optimised WebP
   (long edge 1600–2200 px; landscape 3:2 for tiles, portrait 4:5 for editorial).
3. Save it in `src/assets/images/` (no EXIF or location metadata).
4. Import it in `src/content/images.ts` and add alt text that describes what is
   visible — never identify members by name unless specifically approved.
5. Add a `PHOTOS` entry in `src/content/gallery.ts` using an existing category
   (or add a category to `GALLERY_CATEGORIES`).
6. Record the source file in `docs/media-manifest.md` and update `NOTICE.md` if
   ownership or permission terms change.

### Add or replace a song PDF

1. Keep the supplied original in `media-source/`.
2. Publish a clean, rights-cleared copy under `public/media/songs/` with a stable
   lowercase slug; remove exact duplicates first.
3. Add an entry to `SONGS` in `src/content/songs.ts` with the title derived from
   the supplied filename, page count (`pdfinfo`) and byte size.
4. Keep entries sorted A–Z by title so search and the library order stay stable.

### Add or replace a video clip

1. Keep the raw clip in `media-source/`.
2. Trim/encode to H.264 High + AAC in MP4 at 960×540, faststart, and generate a
   WebP poster (see ADR-0009).
3. Add the files under `public/media/videos/` and update `VIDEOS` in
   `src/content/videos.ts` with a neutral title, description and duration.
4. Do not invent event dates, names or credits; note if no captions are supplied.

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
- [ ] Alt text and captions describe what is visible and do not identify members.
- [ ] New media has confirmed consent/permission and is recorded in `docs/media-manifest.md`; raw uploads stay out of Git.
- [ ] `docs/SRS.md` §12.3 and this document are updated if a source changed.
- [ ] `npm run test` and `npm run build` pass; no excluded/private media appears in `public/media/` or `dist/`.

---

## 7. Media curation record — 29 December 2026

The choir supplied photographs, videos, audio, a sheet-music image, song PDFs and
archives. Raw uploads (about 1 GB) were moved out of `public/` into the
gitignored `media-source/` folder so they are never committed or built. Only
curated, optimised outputs were published. Exact source-to-output mappings are
in [`docs/media-manifest.md`](media-manifest.md).

### 7.1 Photographs

- **23 WebP files** in `src/assets/images/` (4.7 MB total), EXIF-transposed,
  metadata stripped, quality 80–82, long edge 1000–2200 px.
- **22 gallery photos** across four categories:
  - Christmas Uniform Launch — 8;
  - Anniversary Celebration — 10;
  - Choir & Church — 2;
  - Greetings — 2.
- One dedicated hero image (`hero-choir-church.webp`, 2200×1466) and one social
  sharing image (`public/og-image.jpg`, 1200×630) built from a real choir photo.
- Every gallery caption and alt text describes only what is visible. No member
  names, event dates, locations beyond the choir’s church, or photographer
  credits were invented. The two greeting graphics are captioned using their
  visible wording.
- All nine original AI-generated placeholders and the `ImageDisclosure`
  component were removed.

### 7.2 Videos

- **3 clips** in `public/media/videos/` (23 MB including posters), H.264 High
  level 3.1 + AAC LC 128 kbps, 960×540, `+faststart`, with WebP posters.
- **30 s** “Voices of the choir” (excerpt from the 208 s clip, 30–60 s).
- **46 s** “Gathered in church” (near-full 48 s clip).
- **30 s** “Singing together” (excerpt from the 181.6 s clip, 45–75 s).
- Displayed with native controls, `playsInline`, `preload="metadata"`, no
  autoplay. Titles and descriptions are neutral; no event date, credits or
  transcript were supplied. The source footage is labelled the Christmas uniform
  launch.
- **Withheld for review:** the `Talk with Doctor Wantim Mabel…` archive/clips
  are **not published** — their relationship to SAFAC is unverified and the
  medical/emergency-advice context is unclear. They remain in `media-source/`
  pending guidance from the choir.

### 7.3 Audio, anthem and sheet-music image

- `Seigneur de la Danse.mp3` copied unchanged to
  `public/media/audio/seigneur-de-la-danse.mp3` (1.7 MB): 107.3 s (shown as
  1:47), 128 kbps, 44.1 kHz mono. The file had no title/artist tags, so the
  title comes from the filename and no composer, performer, event or date is
  claimed.
- **SAFAC Buea Anthem (added 29 December 2026):**
  - `media-source/safac-anthem/We see God's love in all we do ｜ St. Francis of
Assisi Choir🪺 ⧸ Choir Anthem-Ka-iacInabM.mp3` copied unchanged to
    `public/media/audio/safac-buea-anthem.mp3` (2.9 MB): 187.3 s (shown as 3:07),
    126 kbps, 48 kHz stereo; no title/artist tags existed.
  - `media-source/safac-anthem/SAFAC Anthem.pdf` copied unchanged to
    `public/media/songs/safac-buea-anthem.pdf` (936,379 bytes, 2 pages, scanned
    with CamScanner). The visible sheet header reads “We See God's love in All
    we Do (SAFAC BUEA Anthem)”, “Lyrics: SAFAC”, “Music: Asong F. Zisuh”, “Key F
    4/4”. The page shows lyrics with sol-fa notation; no extra credits or dates
    were added to the site. The PDF and MP3 are featured together on `/music`
    and the PDF is also listed in the searchable A–Z catalogue.
- `WhatsApp Image 2026-12-28 at 4.53.52 PM.jpeg` converted to WebP as
  `public/media/songs/i-believe-in-god-sheet.webp`. Visible text: “I BELIEVE IN
  GOD”, “By Tony Dieme”, “Key E”, “time 4/4 Allegretto”. Published as supplied,
  with a link to the full-size image.

### 7.4 Song PDF library

- **166 unique PDFs** published in `public/media/songs/` (about 168 MB total):
  165 songbook/sheet titles from the collection plus the two-page SAFAC Buea
  Anthem sheet, all catalogued A–Z in `src/content/songs.ts`. Page counts were
  read with `pdfinfo` and byte sizes from the published files. Collection titles
  are derived from the supplied filenames with a small set of casing/spacing
  fixes; the anthem title/credits come from the visible sheet. No composer,
  date, event or attribution was added beyond the source files.
- **3 largest PDFs compressed** with Ghostscript `/ebook` after visual
  comparison showed acceptable legibility:
  - `sacred-masses-in.pdf` — 115 pages, 21 MB;
  - `000-hymnbook-of-st-joseph-mill-hill-bamenda-13-5x20cm.pdf` — 132 pages, 9.1 MB;
  - `holy-week-companion-2022-240311-165940.pdf` — 49 pages, 11.3 MB.
    All other PDFs are copied as supplied.
- **7 exact duplicate pairs removed** (SHA-256 match, one copy kept):
  `HOLY HOLY BY JUDE NNAM_1.pdf`, `MASS OF OUR LADY OF GRACE-1.pdf`,
  `St Leo the Great-1.pdf`, `mass-in-honor-of-st-anthony-mary.pdf`,
  `mass-in-honour-of-st-philomena-2.pdf`, `mass-of-divine-the-mercy.pdf` and
  `sanctus-halogen.pdf`.
- **Excluded from the public library** (kept only in `media-source/`):
  `Company-Rules.pdf`, `Daniella_CatchUp_Assessment (1).pdf`,
  `Eric-Jorgenson_The-Almanack-of-Naval-Ravikant_Final.pdf`,
  `Yannick Contract_043551.pdf`, and `CAMEROON HYMNAL.docx`. These are private,
  unrelated or non-PDF items and should not be published; if the choir
  specifically wants any of them included, confirm ownership and intent first.

### 7.5 Official emblem, social profiles and YouTube playlist

- **Emblem:** the choir supplied `safac logo.jpeg` (323×269 JPEG). A copy is
  preserved in `media-source/Logo/safac-logo-original.jpeg`; it is not published
  raw. The badge was converted to `src/assets/images/safac-emblem.webp`
  (323×269, 34,460 bytes) with the dark corners outside the badge made
  transparent; the badge artwork itself is unchanged. It is used by `Emblem` in
  the header, footer, About and 404 pages, replacing the generated monogram
  placeholder. `VITE_LOGO_URL` can override it. The supplied raster is modest in
  size; a vector or higher-resolution original would improve large-print quality
  if one exists.
- **Social profiles:** the supplied YouTube channel
  <https://www.youtube.com/@SAFACBueatown> (`@SAFACBueatown`) and TikTok profile
  <https://www.tiktok.com/@safac101> (`@safac101`) are defaults in
  `src/content/site.ts` and appear in the footer and Contact page. They open in
  a new tab with `rel="noreferrer noopener"`. Facebook and Instagram remain
  honest “to be added” placeholders.
- **YouTube playlist:** the supplied playlist
  <https://www.youtube.com/playlist?list=PLhgfGRQ99oNViniehkqmzb8rZQBCdTuxZ>
  is linked from `/music` as the “10th Anniversary playlist”, described only as
  choir song renditions from the 10th anniversary on the choir’s YouTube channel.
  Only an external link is used; no player is embedded and no track list,
  credits or dates were invented.

### 7.6 Open confirmations

1. Written permission from the choir/photographers for identifiable members in
   the photographs and videos (guardian consent where anyone under 18 appears).
2. Rights confirmation for the sheet music, songbook PDFs and the audio
   recording, including permission for visually displayed copyright lines.
3. Confirmation on whether the withheld Doctor Wantim Mabel footage should be
   published, and if so in what context.
4. Back up `media-source/` separately: it is preserved locally but gitignored, so
   it is not part of the repository history.
