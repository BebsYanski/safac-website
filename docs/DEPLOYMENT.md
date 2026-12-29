# Deployment

**Target:** GitHub Pages at <https://bebsyanski.github.io/safac-website/>
**Fallback hosts:** any static host (Netlify, Cloudflare Pages, S3 + CDN, Nginx)

The site is a pure static build. There is no server, database or runtime secret.

---

## 1. Prerequisites

- Node.js 22.12 or newer (see `engines` in `package.json`).
- npm 10 or newer.
- A GitHub repository with Pages enabled.
- `gh` CLI authenticated as the repository owner (optional, for setup).

---

## 2. Local build

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build + postbuild
npm run preview    # http://localhost:4173
```

`npm run build` produces `dist/` containing:

```text
dist/
├── index.html
├── 404.html                 # SPA shell for unknown paths
├── about/index.html         # one shell per known route → HTTP 200
├── ministry/index.html
├── membership/index.html
├── events/index.html
├── invite/index.html
├── contact/index.html
├── constitution/index.html
├── privacy/index.html
├── sitemap.xml              # generated from the route table
├── robots.txt               # sitemap URL injected
├── documents/safac-constitution.pdf
├── assets/…                 # hashed JS, CSS, fonts, images
├── favicon.svg, icon-*.png, apple-touch-icon.png
├── og-image.jpg
└── site.webmanifest
```

---

## 3. Environment variables

All values are read at **build time** through `import.meta.env`. Changing them
requires a rebuild and redeploy.

| Variable               | Example                                  | Effect when empty                                             |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------------- |
| `VITE_SITE_URL`        | `https://safac.org`                      | Uses the deployed origin; sitemap falls back to the Pages URL |
| `VITE_LOGO_URL`        | `https://…/emblem.svg`                   | Uses bundled official emblem                                  |
| `VITE_FORM_ENDPOINT`   | `https://formspree.io/f/xxxx`            | Email or on-device fallback                                   |
| `VITE_CONTACT_EMAIL`   | `choir@example.com`                      | Placeholder; mail fallback unavailable                        |
| `VITE_CONTACT_PHONE`   | `+237 6 71 23 45 67`                     | Placeholder                                                   |
| `VITE_WHATSAPP_NUMBER` | `237671234567`                           | WhatsApp card shows an explanation                            |
| `VITE_FACEBOOK_URL`    | `https://facebook.com/…`                 | Dashed placeholder                                            |
| `VITE_YOUTUBE_URL`     | `https://youtube.com/@…`                 | Defaults to `https://www.youtube.com/@SAFACBueatown`          |
| `VITE_INSTAGRAM_URL`   | `https://instagram.com/…`                | Dashed placeholder                                            |
| `VITE_TIKTOK_URL`      | `https://tiktok.com/@…`                  | Defaults to `https://www.tiktok.com/@safac101`                |
| `VITE_MAPS_EMBED_URL`  | `https://www.google.com/maps/embed?pb=…` | Google Maps search link                                       |

For local development, copy `.env.example` to `.env.local` and fill in what you
have. `.env.local` is ignored by git.

> **Never commit real contact details unless the choir has agreed they are
> public.** `.env.local` is for local builds; production values belong in GitHub
> repository variables or the hosting provider’s build settings.

---

## 4. GitHub Pages

### 4.1 One-time setup

1. Create the repository (public):

   ```bash
   gh repo create BebsYanski/safac-website --public --source=. --remote=origin --push
   ```

2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Add configuration under **Settings → Secrets and variables → Actions →
   Variables** using the names in §3. These become `${{ vars.* }}` in the
   workflow.
4. Push to `main`. The `deploy.yml` workflow builds and publishes `dist/`.

### 4.2 Base path

GitHub project sites are served from `/<repository>/`. `vite.config.ts` switches
the base automatically:

```ts
const base = process.env.GITHUB_ACTIONS === 'true' ? '/safac-website/' : '/'
```

GitHub Actions sets `GITHUB_ACTIONS=true`, so the deployed build uses
`/safac-website/`. Local builds use `/`.

This works because:

- `index.html` references assets with `%BASE_URL%`.
- `main.tsx` passes `import.meta.env.BASE_URL` as the router basename.
- `DOCUMENTS.constitution` is prefixed with `BASE_PATH`.
- The manifest uses relative icon paths.

### 4.3 SPA deep links

`scripts/postbuild.mjs` emits a shell copy for every known route
(`dist/about/index.html`, `dist/membership/index.html`, …). GitHub Pages redirects
`/about` to `/about/` and serves that file with **HTTP 200**, so direct visits,
crawlers and link previews see a valid page. The router reads the pathname and
renders the correct page.

Genuinely unknown paths are served `404.html`, which is also a copy of the shell,
so the SPA shows its branded not-found page. That response keeps the 404 status,
which is correct for an unknown URL.

**Verify after every deploy:** open `/membership#alumni` directly in a private
window. It must render the Membership page, not a host 404.

### 4.4 Custom domain

1. Add a `CNAME` file to `public/` containing the apex domain, for example
   `safac.org`.
2. Configure the DNS records GitHub documents (A/AAAA for apex, CNAME for www).
3. Enable **Enforce HTTPS**.
4. Set `VITE_SITE_URL=https://safac.org` so canonical links, OG tags and the
   sitemap use the custom domain.
5. Remove the `/safac-website/` assumption: with a custom domain at the apex,
   the base path must become `/`. Change `vite.config.ts`:

   ```ts
   const base = process.env.GITHUB_ACTIONS === 'true' && !process.env.CUSTOM_DOMAIN ? '/safac-website/' : '/'
   ```

   or simply hard-code `base: '/'` once the custom domain is live, and set
   `CUSTOM_DOMAIN=true` in the workflow if you keep the conditional.

---

## 5. Form delivery

The site supports three modes, chosen automatically at build time.

### Mode A — JSON endpoint (recommended)

Set `VITE_FORM_ENDPOINT` to a service that accepts a JSON `POST`:

- Formspree: `https://formspree.io/f/<id>`
- Basin: `https://usebasin.com/f/<id>`
- A serverless function or worker of your own

The payload is:

```json
{
  "kind": "membership",
  "subject": "Membership enquiry",
  "fields": { "Full name": "…", "Email address": "…" },
  "message": "Human-readable transcript with reference",
  "submittedAt": "2026-12-12T10:00:00.000Z",
  "page": "https://…/membership"
}
```

Any 2xx response is treated as received. Non-2xx or timeout (15 s) falls through
to the next mode so the visitor’s text is never lost. Configure spam protection
at the provider as well as the built-in honeypot.

### Mode B — email draft

With `VITE_CONTACT_EMAIL` set and no endpoint, submitting opens a `mailto:` draft
in the visitor’s email app. The UI states that nothing has been sent until they
send it.

### Mode C — on-device fallback

With neither configured, the inquiry is saved to `localStorage`
(`safac:inquiries`, up to 25 entries) and offered for copying. The UI states it
was not transmitted.

**Do not describe Mode B or C as “sent”** in any promotional material.

---

## 6. Other static hosts

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Add a redirect for SPA routing:

  ```toml
  # netlify.toml
  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```

- Environment variables as in §3. Set `VITE_SITE_URL` to the Netlify URL.

### Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Add a `_redirects` file in `public/`:

  ```text
  /* /index.html 200
  ```

### Nginx

```nginx
root /var/www/safac/dist;
index index.html;

location / {
  try_files $uri $uri/ /index.html;
}

location ~* \.(js|css|woff2?|webp|jpg|svg|png)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

Do **not** cache `index.html` for long; it references hashed assets.

---

## 7. Release checklist

- [ ] `npm ci` from a clean checkout.
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` pass.
- [ ] Build once with each form mode (endpoint, email, manual) and confirm the
      UI wording.
- [ ] Deep link `/membership#alumni` works on the deployed host.
- [ ] `/unknown` shows the branded 404.
- [ ] Constitution PDF downloads from the footer and `/constitution`.
- [ ] OG image appears in a share preview.
- [ ] Lighthouse (mobile) accessibility ≥ 95, best practices ≥ 95.
- [ ] No real contact detail is committed to source.
- [ ] `docs/CONTENT.md` placeholder register reflects reality.

---

## 8. Rollback

Pages deployments are immutable. To roll back:

1. **Actions → Deploy → previous successful run → Re-run all jobs**, or
2. `git revert <commit>` and push to `main`, or
3. Re-run the workflow on an earlier commit via **Re-run jobs**.

Because the site is static, rollback is a redeploy, never a data migration.

---

## 9. Troubleshooting

| Symptom                            | Likely cause                                          | Fix                                                                                   |
| ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Blank page on Pages, 404 on assets | Base path mismatch                                    | Confirm the build ran with `GITHUB_ACTIONS=true` and the repo name is `safac-website` |
| Deep links 404                     | `404.html` missing                                    | Check `postbuild.mjs` ran; confirm Pages uses Actions, not branch + Jekyll            |
| Forms always use manual mode       | `VITE_FORM_ENDPOINT` not set in the build environment | Add the repository variable and redeploy                                              |
| Contact rows say “to be added”     | Variables missing or not passed to the build step     | Check the workflow `env:` block                                                       |
| Map missing                        | `VITE_MAPS_EMBED_URL` empty or blocked by CSP         | Use the search-link fallback or a valid embed URL                                     |
| Sitemap points at the wrong host   | `VITE_SITE_URL` unset                                 | Set it and rebuild                                                                    |
| Fonts look like Times/Arial        | Fontsource CSS not imported                           | Check `main.tsx` and the build output                                                 |
