# Design System

**Product:** SAFAC Website
**Version:** 1.0
**Source:** Magic Patterns prototype, rationalised and reimplemented

---

## 1. Design principles

1. **Dignity over decoration.** The site should feel like a well-kept church
   interior: calm, ordered, warm. No gradients for their own sake, no carousels,
   no confetti.
2. **The word leads.** Typography carries the identity. Photography supports it.
   A visitor should be able to read the page with images disabled.
3. **Gold is a signal, not a surface.** Gold marks the active, the sacred and the
   important. Large gold fields are avoided.
4. **Space is part of the message.** Generous vertical rhythm gives the choir’s
   story room to breathe.
5. **Motion is a courtesy.** Short, quiet entrances. Nothing moves unless it
   helps orientation. Everything respects reduced motion.
6. **Honesty is a design material.** Placeholders look like placeholders.
   Empty states explain themselves. Forms never pretend to have delivered.

---

## 2. Colour

### Palette

| Token       | Hex       | Use                                               |
| ----------- | --------- | ------------------------------------------------- |
| `navy-950`  | `#08122a` | Header, footer, hero veils, primary dark surfaces |
| `navy-900`  | `#0e1c3f` | Cards on dark, mission band, buttons              |
| `navy-800`  | `#162a57` | Hover state for navy buttons                      |
| `navy-700`  | `#213a72` | Informational icons, deep accents                 |
| `navy-100`  | `#e3e8f2` | Subtle selected state, info notice background     |
| `gold-300`  | `#e6cf94` | Accent text on navy, italic display lines         |
| `gold-400`  | `#d6b467` | Rules, hover borders, icon accents                |
| `gold-500`  | `#c49a3f` | Primary button, focus ring, decorative rules      |
| `gold-700`  | `#8a6a22` | Small accent text on light backgrounds            |
| `ivory-50`  | `#fdfbf6` | Page background, light text on navy               |
| `ivory-100` | `#f8f3e7` | Alternating section background                    |
| `ivory-200` | `#efe6d2` | Image placeholders, skeleton surfaces             |
| `ink`       | `#161d33` | Body text on light                                |
| `muted`     | `#555d72` | Secondary body text, metadata                     |
| `line`      | `#e4dccb` | Hairline borders and dividers                     |

### Contrast rules

- Body copy on ivory uses `ink` or `muted`. `muted` is acceptable for secondary
  text at 15 px and above; do not use it for critical instructions at small
  sizes.
- On navy, use `ivory-50` at full or `/80` opacity for body copy. Avoid
  `/60` for text smaller than 12 px.
- `gold-300` on `navy-950` is the preferred accent pair.
- `gold-700` on `ivory-50` is the preferred small accent on light.
- Never place `gold-500` text on `ivory-50` for body copy; it is a decorative and
  large-display colour.

### Usage examples

```tsx
<section className="bg-navy-950 text-ivory-50">…</section>
<section className="border-y border-line bg-ivory-100">…</section>
<p className="text-muted">Secondary copy</p>
<span className="text-gold-700">Kicker</span>
```

---

## 3. Typography

### Families

| Role    | Family             | Weights                       | Notes                                         |
| ------- | ------------------ | ----------------------------- | --------------------------------------------- |
| Display | Cormorant Garamond | 500, 600, 700, italic 500/600 | Headlines, pull quotes, large numerals, motto |
| UI/body | Inter              | 400, 500, 600                 | Navigation, body, labels, buttons             |

Both are self-hosted via Fontsource. There is no external font request.

### Scale

| Role       | Classes                                       | Typical use                   |
| ---------- | --------------------------------------------- | ----------------------------- |
| Display XL | `font-serif text-5xl sm:text-6xl md:text-7xl` | Page hero                     |
| Display L  | `font-serif text-4xl sm:text-5xl`             | Section headings              |
| Display M  | `font-serif text-3xl`                         | Card titles, sub-sections     |
| Display S  | `font-serif text-2xl`                         | List titles, office names     |
| Quote      | `font-serif text-2xl italic`                  | Pull quotes, salutation       |
| Body L     | `text-[17px] leading-relaxed`                 | Long-form paragraphs          |
| Body       | `text-[15px] leading-relaxed`                 | Standard paragraphs, cards    |
| Small      | `text-sm`                                     | Metadata, helper text         |
| Micro      | `text-xs`                                     | Captions, disclosure, kickers |

### Rules

- One `<h1>` per page, in the page hero or the contact hero.
- Section headings are `<h2>`; cards inside a section use `<h3>`.
- Never use all-caps for paragraphs. It is reserved for short labels, the motto
  and the salutation.
- Italic Cormorant is an accent for a single phrase or line, not a whole
  paragraph.
- `text-wrap: balance` is applied to headings and `pretty` to paragraphs.

---

## 4. Layout and spacing

- Maximum content width: `max-w-7xl` (80 rem).
- Horizontal page padding: `px-5` mobile, `sm:px-8` from 640 px.
- Section rhythm: `py-20` mobile, `md:py-24` or `md:py-28` desktop.
- Two-column editorial layouts: `lg:grid-cols-2` or custom fractions with
  `lg:gap-20`.
- Hairline dividers use `border-line`; dark dividers use `border-white/15`.
- Cards use square corners (`rounded-sm` at most). The rounded-full shape is
  reserved for buttons, pills, emblems and avatars.
- Alternating backgrounds create rhythm: `ivory-50` → `ivory-100` → `navy-950`.

### Grid patterns

| Pattern               | Classes                                                                          |
| --------------------- | -------------------------------------------------------------------------------- |
| Four identity threads | `grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4` with `bg-ivory-100` children |
| Activity mosaic       | `grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:grid-cols-3`                     |
| Five-step process     | `grid gap-10 md:grid-cols-5` with a connecting rule                              |
| Office accordion      | `border-b border-line` with `details` rows                                       |

---

## 5. Shape, border and elevation

- **Radius:** `rounded-sm` for cards and image frames; `rounded-full` for pills
  and buttons; `rounded` only for tiny inline markers.
- **Borders:** 1 px `line` on light, `white/15` on dark, `white/10` for header
  separation.
- **Shadows:** effectively none. Depth comes from background contrast and image
  veils, not drop shadows.
- **Image treatment:** photographs sit under a navy veil (`bg-navy-950/50` to
  `/65`) when text overlays them.

---

## 6. Motion

| Interaction              | Duration | Easing            |
| ------------------------ | -------- | ----------------- |
| Button background/colour | 150 ms   | `--ease-out-soft` |
| Standard colour/border   | 150 ms   | `--ease-out-soft` |
| Reveal entrance          | 400 ms   | `--ease-out-soft` |
| Mobile menu              | 180 ms   | ease-out          |
| Lightbox fade            | 160 ms   | ease-out          |

Rules:

- `Reveal` uses an IntersectionObserver and a CSS transition, not a JS animation
  loop.
- `prefers-reduced-motion: reduce` removes transitions and sets revealed content
  visible immediately.
- No parallax, auto-play, bounce or spring physics.
- Hover effects are limited to colour, border and a subtle image scale (1.03).
- `active:scale-[0.98]` on buttons gives tactile feedback without movement.

---

## 7. Components

### Button

Variants: `gold`, `navy`, `outline-light`, `outline-dark`, `link`.

```tsx
<Button to="/membership">Join the Choir</Button>
<Button variant="outline-light" to="/invite">Invite SAFAC</Button>
<a href={pdf} download>Download PDF</a>
```

- `to` renders a router link.
- `href` renders an anchor; external URLs open in a new tab with
  `rel="noreferrer noopener"`.
- `download` marks a download.
- All variants share padding, radius, disabled state and focus ring.
- The `link` variant is for secondary actions inside body copy.

### Field

A render-prop wrapper that guarantees label/error/hint wiring:

```tsx
<Field name="email" label="Email" required error={errors.email}>
  {(props) => <input {...props} type="email" />}
</Field>
```

It supplies `id`, `className`, `aria-invalid`, `aria-describedby` and `required`.
Do not hand-write labels for form controls.

### Notice

Four tones: `info`, `success`, `warning`, `error`. Renders `role="status"` except
errors, which use `role="alert"`. Used for form outcomes, missing channels and
privacy caveats.

### PageHero

Inner-page hero with label, display title, intro, optional children (anchor
pills or CTA) and a photographic background under a navy gradient. The image is
decorative (`alt=""`); the visible title carries meaning.

### SectionHeading

Kicker (small gold label), serif title, optional intro. `tone="dark"` for navy
sections. `align="center"` for the final CTA only.

### Placeholder

Dashed inline marker for missing data. On light backgrounds it is gold-tinted;
on dark backgrounds it is a translucent white outline. Always paired with
explanatory copy.

### RehearsalNote / RehearsalCard

The canonical schedule presentation. Always includes the Article XXI caveat that
days and times may change. Never show the times without the caveat.

### Gallery and Lightbox

Masonry via CSS columns; filter pills use `aria-pressed`. Lightbox is a modal
dialog with focus trap, arrow-key navigation, Escape and focus restoration.

### Header and Footer

Header: sticky, navy, 72 px, emblem + wordmark, desktop nav at `xl`, mobile menu
below. Footer: four columns, social links (YouTube and TikTok configured;
Facebook and Instagram show placeholders until supplied), Constitution and
Privacy links, salutation.

---

## 8. Iconography

- `lucide-react`, 14–22 px in UI, 26–30 px in empty states.
- Icons are decorative unless they are the only content of a control. Decorative
  icons use `aria-hidden="true"`.
- Do not mix icon families.
- Gold-700 for icons on light; gold-300 for icons on navy.

---

## 9. Imagery and media

### Current state

All AI-generated placeholders have been removed. The site now uses real media
supplied by the choir:

- **23 WebP photographs** in `src/assets/images/` (22 gallery photos across four
  categories plus a dedicated hero image), optimised from supplied originals.
- **3 short self-hosted MP4 clips** on Events & Gallery, with WebP posters.
- **2 audio recordings** (`Seigneur de la Danse` and the SAFAC Buea Anthem) and
  **1 sheet-music image** on the Music page, plus a featured Choir Anthem card
  with its 3:07 recording and two-page PDF, alongside the searchable 166-title
  PDF library.

There is no on-page illustrative-image disclosure because no illustrative image
remains. Written consent/rights confirmation is tracked in `docs/CONTENT.md` §7.

### Rules

- Alt text and gallery captions describe only what is visible and never identify
  members by name unless specifically approved. Example: “Choir members seated
  together inside the church”.
- Decorative background photos use `alt=""` and `aria-hidden="true"`; informative
  photos use the alt text from `src/content/images.ts`.
- Never invent event dates, locations, credits or captions. Greeting graphics use
  their visible wording.
- Gallery photos are lazy-loaded except page heroes that request priority; the
  filter pills expose `aria-pressed`, and the lightbox repeats category, caption
  and position (no disclosure line).
- Video uses native controls, `playsInline`, `preload="metadata"`, poster images
  and no autoplay. Titles and descriptions stay neutral; the note below the grid
  states that clips have sound and no captions because no transcript was supplied.
- Audio uses native controls, `preload="metadata"`, an accessible label and a
  direct download link. PDF library cards show title, page count and file size;
  the list starts with 24 entries and loads more on request. Search results are
  announced with `role="status"` and PDF links open in a new tab with
  `rel="noreferrer noopener"`.
- Media remains the property of SAFAC and the respective creators/rights holders;
  see `NOTICE.md`.

### Art direction for future photographs

- Available light, warm neutrals, navy/gold accents.
- Candid rehearsal and liturgy moments over posed portraits.
- Avoid flash-on-camera group shots; prefer natural window light.
- Landscape 3:2 for activity tiles; portrait 4:5 for editorial images; square
  crops for the preview mosaic. Keep long edge 1600–2200 px and export WebP at
  quality 80–82 with metadata removed.

---

## 10. Voice and tone

- **Warm, plain, dignified.** Short sentences. No marketing superlatives.
- **First person plural** for the choir (“we sing”, “our ministry”).
- **Second person** for the visitor (“you are welcome”, “tell us”).
- **British/Cameroonian English:** “organised”, “programme”, “colour”, “FCFA”.
- **No promises the choir has not made.** Prefer “may be invited” over “we will
  sing at your event”.
- **No invented numbers, names or dates.** Use “to be added” or omit.
- **Religious language is used naturally**, not performatively.

### Examples

| Instead of                       | Write                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------- |
| “Book SAFAC now!”                | “Invite SAFAC to your celebration.”                                              |
| “We are the best choir in Buea.” | “A Catholic music ministry rooted in the life of the parish.”                    |
| “100+ members” (unverified)      | Omit the statistic.                                                              |
| “Free!” (without conditions)     | “The choir renders its services free of charge for qualifying member occasions.” |

---

## 11. Accessibility checklist for new components

- [ ] Semantic element chosen before `div` + role.
- [ ] Keyboard reachable and operable; visible focus.
- [ ] Accessible name for every icon-only control.
- [ ] State exposed (`aria-expanded`, `aria-pressed`, `aria-current`,
      `aria-invalid`).
- [ ] Error/status announced (`role="alert"` or `role="status"`).
- [ ] Colour is not the only carrier of meaning.
- [ ] Contrast checked for text and icons.
- [ ] Motion respects reduced motion.
- [ ] Touch target ≥ 44×44 px where practical.
- [ ] Tested at 320 px with 200% zoom.

---

## 12. Do and do not

| Do                                   | Do not                                  |
| ------------------------------------ | --------------------------------------- |
| Use one gold accent per view         | Fill large areas with gold              |
| Let a serif headline carry a section | Use serif for body copy                 |
| Use `Reveal` for a few key moments   | Animate every card                      |
| Show a clear empty state             | Invent an event to fill space           |
| Use `Placeholder` for missing data   | Use lorem ipsum or fake contact details |
| Keep image veils consistent          | Mix unreadable text over busy photos    |
| Write “not yet connected”            | Write “sent” when nothing was sent      |
