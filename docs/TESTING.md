# Testing

**Strategy:** automate what is deterministic; manually verify what depends on a
browser, a keyboard or a build mode.

There are no end-to-end browser tests in v1 (ADR-0007). The interaction surface
is small and the high-risk paths have explicit manual scripts.

---

## 1. Commands

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm test`             | Run all Vitest unit tests once           |
| `npm run test:watch`   | Watch mode                               |
| `npm run typecheck`    | TypeScript, strict, no emit              |
| `npm run lint`         | ESLint (flat config, hooks rules)        |
| `npm run format:check` | Prettier verification                    |
| `npm run build`        | Typecheck + production build + postbuild |
| `npm run preview`      | Serve the production build               |

CI runs `npm ci`, lint, typecheck, test and build on every push and pull request.

---

## 2. Unit tests

Location: `src/lib/*.test.ts`. Environment: Node (no DOM needed).

| File                    | Covers                                                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `validation.test.ts`    | Email and phone formats, local-date conversion, today-or-later, required/minLength, error ordering                                       |
| `events.test.ts`        | Date/title sorting without mutation, upcoming and past filtering, noon parsing, en-GB formatting, day/month badge                        |
| `submitInquiry.test.ts` | Reference format, transcript header, field ordering, empty-field omission                                                                |
| `media.test.ts`         | Song search normalisation (case, accents, apostrophes), multi-term AND matching, empty/no-match cases, file-size and duration formatting |

**Current total:** 28 tests across four files.

### Conventions

- Test behaviour, not implementation details.
- Build the smallest fixture that expresses the rule.
- Include one empty/edge case per function.
- Never call the network. `submitInquiry`’s endpoint path is exercised manually.
- Dates are passed explicitly; do not depend on the machine clock.

### Adding a test

```ts
import { describe, expect, it } from 'vitest'
import { isEmail } from './validation'

describe('isEmail', () => {
  it('rejects a missing top-level domain', () => {
    expect(isEmail('choir@example')).toBe(false)
  })
})
```

---

## 3. Static checks

- **TypeScript** catches malformed content (an event missing `venue`, a photo
  referencing an unknown image key, a song missing `pages`/`bytes` or a video
  missing a poster) at build time.
- **Asset references** in `src/content/songs.ts`, `videos.ts` and `images.ts`
  are checked by the manual asset-integrity script MT-16 and by the browser QA
  pass.
- **ESLint** includes the React Hooks rules, including the rule against
  synchronous `setState` in effects.
- **Prettier** enforces formatting; do not hand-format.

---

## 4. Manual test scripts

Run these against `npm run preview` (or the deployed URL) before a release.

### MT-01 — Mobile menu

1. Set the viewport to 375 × 812.
2. Focus the menu button and press Enter.
3. Press Escape.

**Expected:** the menu opens below the header with the first link focused; the
page behind does not scroll; Escape closes it and focus returns to the button.
Navigating to another page closes it.

### MT-02 — Deep links

Visit each of `/about`, `/ministry`, `/membership#alumni`, `/events`, `/music`,
`/invite`, `/contact`, `/constitution`, `/privacy` directly.

**Expected:** each renders the correct page on the deployed host; the hash lands
on the alumni card; `/music` returns 200 and loads the audio player, sheet image
and first 24 PDF titles.

### MT-03 — Gallery and lightbox

1. Open Events & Gallery.
2. Select the “Anniversary Celebration” filter (10 photos).
3. Open the first photo, press →, then ←, then Escape.
4. Switch to “All” and verify all 22 photos across the four categories load.

**Expected:** only anniversary photos are shown; the lightbox opens with focus on
Close, shows position “1 / 10”, category and caption; arrow keys cycle within
the filtered set; Escape closes and returns focus to the thumbnail; Tab stays
inside the dialog; no illustrative-image disclosure appears.

### MT-04 — Form validation

Submit each form empty, then with a bad email, then with a short phone number.

**Expected:** the first invalid field receives focus; messages are announced;
no network request is made; the submit button is not disabled by errors.

### MT-05 — Endpoint mode

Build with `VITE_FORM_ENDPOINT` set to a test endpoint.

**Expected:** the button reads “Sending…” and is disabled; success appears only
after a 2xx; a forced failure does not claim delivery and leaves copyable text.

### MT-06 — Email mode

Build with `VITE_CONTACT_EMAIL` set and no endpoint.

**Expected:** submission opens a `mailto:` draft; the UI states that nothing has
been sent yet; the draft contains the reference and all filled fields.

### MT-07 — Manual mode

Build with no endpoint and no email.

**Expected:** a warning is shown before submission; after submitting, the message
is saved in `localStorage` under `safac:inquiries`, a reference is displayed, the
copy action works, and the UI states it was not transmitted.

### MT-08 — Unknown route

Visit `/something-that-does-not-exist`.

**Expected:** the branded 404 with working Home and Ministry actions; the page is
`noindex`.

### MT-09 — Reduced motion

Enable the OS reduced-motion setting and reload.

**Expected:** no entrance or fade transitions; content is immediately visible;
the menu still opens and closes.

### MT-10 — Missing configuration

Build with every `VITE_*` value empty.

**Expected:** contact rows show “to be added”; WhatsApp explains the missing
number; the map offers a search link; the bundled official emblem still shows;
Facebook and Instagram show placeholders; YouTube and TikTok keep their supplied
defaults; nothing crashes.

### MT-11 — Keyboard sweep

Tab through the home page from the top.

**Expected:** skip link appears first; every link and button is reachable; the
focus ring is visible; the order follows the visual order.

### MT-12 — Responsive sweep

Check 280, 320, 360, 375, 414, 640, 768, 1024, 1280, 1440, 1920 and 2560 px.

**Expected:** no horizontal scrolling; no element extends past the viewport;
text does not clip; navigation switches to the menu below 1280 px; the mottos,
five-step and four-step grids wrap cleanly; gallery filters and long button
labels wrap on narrow screens; the lightbox controls stay usable at 320 px; the
mosaic and footer stack cleanly.

Open the mobile menu, a gallery lightbox, the music search/results at 280 px,
video cards, form validation errors, all widened disclosure panels and the 404
page at 320 px and 375 px, and repeat the overflow check in those states.

### MT-13 — Constitution

Open the footer link and the `/constitution` buttons.

**Expected:** the PDF downloads/opens; all 22 article summaries expand; the page
states that the PDF is authoritative.

### MT-14 — Music Library, search and audio

1. Open `/music` from the header, footer and home page.
2. Confirm the page shows the featured Choir Anthem card (3:07 audio + two-page
   PDF), the second audio player, sheet-music image and first 24 title cards,
   with “166 PDF titles” and the A–Z status line.
3. Click “Show 24 more” and confirm 48 cards.
4. Search `sanctus`; search `popes gloria`; search `zzzz nomatch`; clear search.
5. Open the anthem PDF and any PDF card with keyboard and mouse.
6. Play/pause both audio players and use their download links.

**Expected:** show-more adds 24 cards; `sanctus` returns 12 results and the
`aria-live` status announces the count; `popes gloria` matches
“Pope's Mass - Gloria” despite case/apostrophe; no-match shows the empty state;
clearing restores all titles and initial 24 cards; PDF links open in a new tab
with `rel="noreferrer noopener"` and return `application/pdf`; the anthem MP3
shows 3:07 and the collection MP3 shows 1:47, both load with
`preload="metadata"`, play, and download; the anthem PDF opens as a two-page
`application/pdf`. No console errors.

### MT-15 — Video gallery

1. Scroll to “Hear the choir.” on Events & Gallery.
2. Confirm three video cards, titles, durations and posters appear.
3. Confirm the page does not autoplay or preload the full clips.
4. Play each clip; seek; pause; use the download link in an unsupported browser
   fallback if desired.
5. Resize to 280 px and 375 px.

**Expected:** all three clips play with sound/skip controls, native controls and
no autoplay; `preload="metadata"`; the no-captions note is visible; cards stack
without horizontal overflow. The withheld Doctor Wantim Mabel footage is absent.

### MT-16 — Media integrity and exclusions

1. Run `npm run build`.
2. Check that all 166 PDFs, 2 MP3s, 3 MP4s and 3 WebP posters referenced in
   `src/content/` exist under `dist/media/`.
3. Check that `media-source/` is untracked (`git check-ignore media-source`).
4. Confirm excluded items (Company-Rules, Daniella assessment, Almanack,
   Yannick contract, Cameroon Hymnal DOCX, Doctor Wantim Mabel clips) are absent
   from `public/` and `dist/`.

**Expected:** every referenced file returns HTTP 200 with the correct MIME type
(`application/pdf`, `audio/mpeg`, `video/mp4`, `image/webp`) and byte ranges for
audio/video; no raw or excluded file is committed or built; no `ImageDisclosure`
or “illustrative” wording remains in `src/`.

---

## 5. Accessibility verification

1. Run Lighthouse (mobile) on `/` and `/membership`.
2. Target: accessibility ≥ 95, best practices ≥ 95.
3. Run an axe scan if available.
4. Keyboard-test the menu, gallery, lightbox and forms (MT-01, MT-03, MT-04, MT-11).
5. Check contrast of `muted` text and `gold-700` accents at 100% and 200% zoom.
6. Confirm decorative images have `alt=""` and informative images have alt text.

---

## 6. Build verification

After `npm run build`, confirm:

```text
dist/index.html
dist/404.html
dist/about/index.html
dist/membership/index.html
dist/music/index.html
dist/sitemap.xml
dist/robots.txt            # contains the absolute sitemap URL
dist/documents/safac-constitution.pdf
dist/og-image.jpg
dist/site.webmanifest
dist/media/songs/          # 166 PDFs + i-believe-in-god-sheet.webp
dist/media/audio/          # seigneur-de-la-danse.mp3, safac-buea-anthem.mp3
dist/media/videos/         # 3 MP4s + 3 WebP posters
```

Then `npm run preview` and check:

- `/` renders with fonts and images.
- `/membership#alumni` scrolls to the alumni card.
- `/unknown` renders the 404.
- `/about`, `/music` and `/membership#alumni` return 200 and render the correct page.
- The JS console has no errors or failed requests (aborted range probes for
  audio/video metadata are harmless).

---

### Recorded browser QA — 29 December 2026

A headless Chromium pass (patchright) against `npm run preview` covered:

- all ten routes at 280, 320, 375, 414, 768, 1024, 1280, 1440, 1920 and 2560 px:
  no horizontal overflow, no broken images, one `h1` per route, no unnamed links
  or unlabelled inputs, no missing `alt`, no heading-level skips;
- gallery filter (10 anniversary photos), lightbox open/close on Escape;
- video playback metadata (30 s, 960×540) and poster loads;
- music search (`sanctus` → 12, apostrophe-insensitive `popes gloria`,
  no-match empty state, clear), show-more (24 → 48), audio metadata/playback
  (107.3 s) and sheet image;
- mobile menu at 375 px reveals the Music link;
- no console errors and no failed asset requests other than deliberate media
  metadata range aborts.

Refresh this record after media or layout changes.

---

## 7. Known gaps

- No committed E2E browser automation (the QA above was run ad hoc).
- No visual regression snapshots.
- No automated accessibility assertions.
- Form-endpoint behaviour is verified manually because it depends on build-time
  configuration and a third party.
- Video captions are not available because no transcript was supplied.

These are documented trade-offs, not oversights. If the site grows a CMS,
accounts or payments, add Playwright and axe before that change ships.
