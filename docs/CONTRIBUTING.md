# Contributing

Thank you for helping maintain the SAFAC website. This project is small, so the
process is light — but a few rules protect the choir’s accuracy and the site’s
honesty.

---

## 1. Before you start

- Read `docs/ARCHITECTURE.md` and `docs/CONTENT.md`.
- The **Constitution** is the source of truth for anything about the choir.
  `public/documents/safac-constitution.pdf` is authoritative.
- Do not invent names, dates, fees, statistics or contact details.
- Do not commit real contact details to source. Use `.env.local`.

---

## 2. Setup

```bash
git clone https://github.com/BebsYanski/safac-website.git
cd safac-website
npm ci
cp .env.example .env.local   # optional
npm run dev
```

Requirements: Node 22.12+, npm 10+.

---

## 3. Workflow

1. Create a branch: `git switch -c fix/mobile-menu-focus`.
2. Make a focused change.
3. Run the full check locally:

   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   npm run format:check
   ```

4. Commit with a clear message (see §5).
5. Open a pull request describing the change and the evidence behind any content
   change.

CI runs lint, typecheck, tests and a production build on every pull request.

---

## 4. Code standards

### General

- TypeScript strict mode; no `any` unless justified in a comment.
- Prefer pure functions in `src/lib/`; test them with Vitest.
- Components stay presentational; content comes from `src/content/`.
- Do not add a dependency for something the platform already does.
- Accessibility is part of “done”, not a follow-up.

### Naming

| Thing           | Convention                   | Example              |
| --------------- | ---------------------------- | -------------------- |
| Components      | PascalCase file and export   | `MembershipForm.tsx` |
| Hooks           | `use` prefix                 | `useInquiryForm.ts`  |
| Content modules | lower-case noun              | `membership.ts`      |
| CSS tokens      | `--color-…`, `--font-…`      | `--color-navy-950`   |
| Test files      | `*.test.ts` next to the unit | `validation.test.ts` |

### Imports

- Order: external packages, blank line, internal absolute-ish relative imports.
- Use `import type` for type-only imports (enforced by ESLint).
- Avoid deep relative chains beyond `../../`.

### Styling

- Use design tokens (`bg-navy-900`, `text-gold-700`), never raw hex.
- Use `cn()` when composing conditional classes.
- Keep custom CSS in `src/styles/index.css` and explain it.
- New interactive elements need focus styles and reduced-motion behaviour.

---

## 5. Commit messages

Use a short imperative subject, then a body when useful:

```text
Fix mobile menu focus return

The menu closed on route change but left focus on the removed button.
Track the route the menu was opened on so navigation closes it during
render, and return focus to the trigger on Escape.
```

Prefixes are not mandatory, but `fix:`, `feat:`, `docs:`, `test:`, `chore:` are
welcome.

---

## 6. Content changes

Any change to a fact needs a source. In the pull request, state:

- the claim being changed,
- the Constitution article or written instruction that supports it,
- the files updated (content module, docs/SRS source map, docs/CONTENT).

Use the content checklist in `docs/CONTENT.md` §6.

---

## 7. Accessibility expectations

- Keyboard operable, visible focus, accessible name.
- State exposed with ARIA (`aria-expanded`, `aria-pressed`, `aria-invalid`).
- Status messages announced (`role="status"` / `role="alert"`).
- Contrast checked against `docs/DESIGN_SYSTEM.md`.
- Tested across 280 px–2560 px (including 320, 375, 768, 1024 and 1440 px), and with reduced motion.

---

## 8. Pull request checklist

- [ ] One purpose per PR.
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` pass.
- [ ] `npm run format:check` passes.
- [ ] No secrets or real contact details committed.
- [ ] No invented facts.
- [ ] Docs updated when behaviour, content sources or deployment change.
- [ ] Screenshots or a short recording for visible UI changes.
- [ ] Placeholder register updated if a placeholder was filled or added.

---

## 9. Reporting bugs and requesting changes

Use the issue templates in `.github/ISSUE_TEMPLATE/`. Include the URL, viewport,
browser and steps to reproduce. For content errors, quote the Constitution where
possible.

Security issues: follow `SECURITY.md` instead of opening a public issue.

---

## 10. Licence

By contributing, you agree that code contributions are licensed under the MIT
License (`LICENSE`) and that organisational material remains the property of
SAFAC (`NOTICE.md`).
