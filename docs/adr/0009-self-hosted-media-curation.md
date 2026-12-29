# ADR-0009 — Self-host curated media; keep raw uploads outside Git

- **Status:** Accepted
- **Date:** 29 December 2026
- **Deciders:** Maintainers
- **Context:** The choir supplied photographs, videos, two audio recordings
  (including the choir anthem), a sheet-music image, 166 song/anthem PDFs and
  archives (about 1 GB of raw uploads),
  including private/unrelated documents and footage whose relation to SAFAC
  could not be verified. The site must publish the useful media without
  committing raw uploads, bloating the JS bundle, leaking private files or
  inventing facts about them.

## Decision

1. **Raw uploads stay out of Git.** They are preserved in the gitignored
   `media-source/` folder; only curated, optimised outputs under
   `src/assets/images/` and `public/media/` are committed and built.
2. **Photographs** are EXIF-transposed, metadata-stripped WebP files imported
   from `src/assets/images/` (fingerprinted by Vite, base-path-aware). Alt text
   and captions describe only what is visible and never identify members.
3. **PDFs, audio, video and posters** live under `public/media/` with stable
   paths resolved through `assetUrl()` so GitHub Pages' `/safac-website/` base
   works. Song PDFs are deduplicated by SHA-256; the three largest are
   compressed with Ghostscript `/ebook` after a visual legibility check.
4. **Videos** are H.264 High + AAC MP4 at 960×540 with `+faststart` and WebP
   posters. They use native controls, `preload="metadata"`, no autoplay and a
   visible note that no captions were supplied.
5. **Audio** uses native controls, `preload="metadata"`, a direct download link
   and an accessible label. No credits, dates or performers are added unless
   supplied.
6. **Music library** metadata is compiled into `src/content/songs.ts`;
   collection titles derive from supplied filenames with only light
   casing/spacing fixes, while the choir anthem title and credits come from its
   visible sheet. The page renders 24 titles at a time and filters client-side
   on title with `useDeferredValue`. PDF links open in a new tab with
   `rel="noreferrer noopener"`.
7. **Exclusions:** private/unrelated documents, non-PDF items and the Talk with
   Doctor Wantim Mabel footage (unverified relation to SAFAC; unclear
   medical/emergency-advice context) are not published. The curation record is
   `docs/CONTENT.md` §7 and the source-to-output manifest is
   `docs/media-manifest.md`.
8. **Rights:** supplied media remains the property of SAFAC and the respective
   creators/rights holders (`NOTICE.md`). Written consent for identifiable
   people and rights confirmation for songs/recordings remain documented
   handover items (`docs/PROGRESS.md` B-5, B-9).

## Rationale

- **Privacy and safety:** unpublished uploads and excluded documents never
  enter repository history, `public/` or `dist/`.
- **Honesty:** captions, titles and credits come only from visible content or
  supplied filenames; no event dates, names or credits are invented.
- **Performance:** media is not bundled into JS/CSS and is not fetched until a
  visitor opens a PDF, plays a clip or starts the audio. Photos are
  fingerprinted and cacheable.
- **Compatibility:** static hosting on GitHub Pages serves `public/media/`
  directly, including byte-range requests for audio/video.
- **Auditability:** `docs/media-manifest.md` maps every published output to its
  source and records exclusions for consent/takedown requests.

## Alternatives considered

| Alternative                                         | Why not                                                                                                      |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Commit raw `media-source/` uploads                  | Includes private/unrelated files, ~1 GB bloat, violates curation intent                                      |
| External media CDN / object storage                 | Adds a third-party dependency and privacy surface; GitHub Pages already serves static files with byte ranges |
| Commit PDFs under `src/assets/` as imported modules | Imports would fingerprint/duplicate large binaries and make stable download URLs harder                      |
| Embed PDFs in an in-page viewer                     | Extra dependency; opens the door to rendering private/unrelated content and slows the page                   |
| Auto-publish every supplied file                    | Would publish private, unrelated or unverified material and non-music files                                  |

## Consequences

**Positive**

- Only reviewed, optimised media ships; `dist/` contains no excluded files.
- Visitors get fast pages and media loads only on demand.
- Provenance and exclusions are recorded and reviewable.

**Negative**

- The repository grows by roughly 195 MiB of media; future large collections
  should consider external hosting.
- Raw originals are gitignored and need a separate backup.
- Media changes require a code/content update and redeploy.
- Consent and rights confirmation for published media remain pending choir
  decisions.
