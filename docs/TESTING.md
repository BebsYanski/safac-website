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

| File                    | Covers                                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `validation.test.ts`    | Email and phone formats, local-date conversion, today-or-later, required/minLength, error ordering                |
| `events.test.ts`        | Date/title sorting without mutation, upcoming and past filtering, noon parsing, en-GB formatting, day/month badge |
| `submitInquiry.test.ts` | Reference format, transcript header, field ordering, empty-field omission                                         |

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
  referencing an unknown image key) at build time.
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

Visit each of `/about`, `/ministry`, `/membership#alumni`, `/events`, `/invite`,
`/contact`, `/constitution`, `/privacy` directly.

**Expected:** each renders the correct page on the deployed host; the hash lands
on the alumni card.

### MT-03 — Gallery and lightbox

1. Open Events & Gallery.
2. Select the “Rehearsals” filter.
3. Open the first photo.
4. Press →, then ←, then Escape.

**Expected:** only rehearsal photos are shown; the lightbox opens with focus on
Close; arrow keys cycle within the filtered set; Escape closes and returns focus
to the thumbnail; Tab stays inside the dialog.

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
number; the map offers a search link; the emblem shows the monogram; nothing
crashes.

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

Open the mobile menu, a gallery lightbox, form validation errors, all widened
disclosure panels and the 404 page at 320 px and 375 px, and repeat the overflow
check in those states.

### MT-13 — Constitution

Open the footer link and the `/constitution` buttons.

**Expected:** the PDF downloads/opens; all 22 article summaries expand; the page
states that the PDF is authoritative.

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
dist/sitemap.xml
dist/robots.txt            # contains the absolute sitemap URL
dist/documents/safac-constitution.pdf
dist/og-image.jpg
dist/site.webmanifest
```

Then `npm run preview` and check:

- `/` renders with fonts and images.
- `/membership#alumni` scrolls to the alumni card.
- `/unknown` renders the 404.
- `/about` and `/membership#alumni` return 200 and render the correct page.
- The JS console has no errors or failed requests.

---

## 7. Known gaps

- No E2E browser automation.
- No visual regression snapshots.
- No automated accessibility assertions.
- Form-endpoint behaviour is verified manually because it depends on build-time
  configuration and a third party.

These are documented trade-offs, not oversights. If the site grows a CMS,
accounts or payments, add Playwright and axe before that change ships.
