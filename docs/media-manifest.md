# Media manifest — curated outputs and provenance

**Curation date:** 29 December 2026  
**Raw uploads:** `media-source/` (gitignored, not committed)  
**Published outputs:** `src/assets/images/`, `public/media/`

This manifest records what was published from the supplied uploads, where it came from, and what was excluded. It supports consent checks, credits and future takedowns. Dimensions and byte sizes were measured from the published files. Nothing in the uploads was invented as a date, name, event or credit.

---

## 1. Photographs

All 23 files are WebP, EXIF-rotated, metadata-stripped and served from `src/assets/images/`. The 22 gallery entries are described in `src/content/gallery.ts`; `src/content/images.ts` maps page surfaces to them.

| Output file                                                        | Source in `media-source/`                                             | Size (px) |   Bytes | Usage                                          |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- | --------- | ------: | ---------------------------------------------- |
| `hero-choir-church.webp` (`hero`)                                  | `Images/IMG_0578.JPG.jpeg`                                            | 2200×1466 | 469,938 | Hero; also gallery source for choirChurchGroup |
| `choir-members-portrait.webp` (`welcome / choirPairPortrait`)      | `Images/IMG_0575.JPG.jpeg`                                            | 1000×1600 | 184,472 | Home welcome; gallery                          |
| `choir-outside-church.webp` (`choirChurchGroup`)                   | `Images/IMG_0578.JPG.jpeg`                                            | 1600×1067 | 274,002 | Gallery — Choir & Church                       |
| `uniform-launch-congregation.webp` (`uniformIndoorWide`)           | `2026 - christmas day uniform launch/photo_5_2026-12-29_08-29-44.jpg` | 1280×960  | 272,286 | Gallery — launch                               |
| `uniform-launch-seated.webp` (`rehearsal / uniformSeated`)         | `2026 - christmas day uniform launch/photo_4_2026-12-29_08-29-44.jpg` | 960×1280  | 188,474 | Home; gallery — launch                         |
| `uniform-launch-standing.webp` (`uniformStanding`)                 | `2026 - christmas day uniform launch/photo_9_2026-12-29_08-29-21.jpg` | 960×1280  | 237,626 | Gallery — launch                               |
| `uniform-launch-choir-outside.webp` (`uniformGroupOutdoor`)        | `2026 - christmas day uniform launch/photo_5_2026-12-29_08-29-33.jpg` | 1280×854  | 185,466 | Gallery — launch                               |
| `uniform-launch-members-outside.webp` (`uniformGroupPortrait`)     | `2026 - christmas day uniform launch/photo_8_2026-12-29_08-29-33.jpg` | 1080×810  | 150,640 | Gallery — launch                               |
| `uniform-launch-two-members.webp` (`uniformPair`)                  | `2026 - christmas day uniform launch/photo_5_2026-12-29_08-29-21.jpg` | 960×1280  | 254,070 | Gallery — launch                               |
| `uniform-launch-three-members.webp` (`uniformTrio`)                | `2026 - christmas day uniform launch/photo_8_2026-12-29_08-30-09.jpg` | 960×1280  | 284,500 | Gallery — launch                               |
| `uniform-launch-uniform-detail.webp` (`uniformBack`)               | `2026 - christmas day uniform launch/photo_5_2026-12-29_08-30-38.jpg` | 960×1280  | 248,630 | Gallery — launch                               |
| `anniversary-choir-in-church.webp` (`annivChurchGroup / candles`)  | `safac-anniversary-images.zip → Y94A0119.jpg`                         | 1600×936  | 212,918 | Gallery — anniversary; page imagery            |
| `anniversary-choir-singing.webp` (`annivSinging / retreat`)        | `safac-anniversary-images.zip → Y94A0029.jpg`                         | 1600×1089 | 131,598 | Gallery — anniversary; Music page hero         |
| `anniversary-stage.webp` (`annivStage / celebration`)              | `safac-anniversary-images.zip → Y94A0181.jpg`                         | 1600×919  | 257,780 | Gallery — anniversary; page hero imagery       |
| `anniversary-certificate.webp` (`annivCertificate`)                | `safac-anniversary-images.zip → Y94A0197.jpg`                         | 1600×1067 | 205,190 | Gallery — anniversary                          |
| `anniversary-cake-cutting.webp` (`annivCakeCutting`)               | `safac-anniversary-images.zip → Y94A0296.jpg`                         | 1600×1067 | 115,532 | Gallery — anniversary                          |
| `anniversary-cake-table.webp` (`annivCakeTable`)                   | `safac-anniversary-images.zip → Y94A0322.jpg`                         | 1600×1067 | 148,066 | Gallery — anniversary                          |
| `anniversary-choir-yellow.webp` (`annivYellowChoir / performance`) | `safac-anniversary-images.zip → Y94A9643.jpg`                         | 1600×1067 | 177,456 | Gallery — anniversary; page imagery            |
| `anniversary-choir-teal.webp` (`annivTealChoir`)                   | `safac-anniversary-images.zip → Y94A9740.jpg`                         | 1248×1600 | 169,680 | Gallery — anniversary                          |
| `anniversary-shared-meal.webp` (`annivMeal / fellowship`)          | `safac-anniversary-images.zip → Y94A9852.jpg`                         | 1600×1067 |  72,768 | Gallery — anniversary; home section            |
| `anniversary-members-smiling.webp` (`annivBlueTrio / outreach`)    | `safac-anniversary-images.zip → Y94A9886.jpg`                         | 1600×1067 |  90,092 | Gallery — anniversary; home tile               |
| `safac-christmas-greeting.webp` (`greetingChristmas`)              | `Images/WhatsApp Image 2026-12-28 at 8.15.08 AM.jpeg`                 | 1024×1280 | 250,650 | Gallery — Greetings                            |
| `safac-thank-you-greeting.webp` (`greetingThanks`)                 | `Images/WhatsApp Image 2026-12-28 at 9.18.19 AM.jpg`                  | 1600×1067 | 271,220 | Gallery — Greetings                            |

Social image `public/og-image.jpg` (1200×630, JPEG, 169,136 bytes) was generated from `Images/IMG_0578.JPG.jpeg` with the site’s brand typography.

---

## 2. Videos

Encoded H.264 High (level 3.1) + AAC LC 128 kbps, 960×540, 25 fps, `+faststart`, with WebP posters (1280 px wide). Displayed with native controls, `preload="metadata"`, no autoplay; no transcript was supplied.

| Source clip (in `media-source/`)                                        | Excerpt | Output (`public/media/videos/`) | Poster                           | Duration | Output bytes |
| ----------------------------------------------------------------------- | ------- | ------------------------------- | -------------------------------- | -------- | -----------: |
| `2026 - christmas day uniform launch/video_2026-12-29_08-26-25.mp4`     | 30–60 s | `choir-voices.mp4`              | `choir-voices-poster.webp`       | 30.0 s   |    8,287,698 |
| `2026 - christmas day uniform launch/video_2026-12-29_08-26-45 (7).mp4` | 1–47 s  | `gathered-in-church.mp4`        | `gathered-in-church-poster.webp` | 46.0 s   |    6,236,636 |
| `2026 - christmas day uniform launch/video_2026-12-29_08-26-45.mp4`     | 45–75 s | `singing-in-church.mp4`         | `singing-in-church-poster.webp`  | 30.05 s  |    9,169,823 |

**Withheld:** the `Talk with Doctor Wantim Mabel…` archive and clips are not published and do not appear in `public/` or `dist/`. Their relationship to SAFAC is unverified and the medical/emergency-advice context is unclear. They remain in `media-source/` for the choir to confirm or withdraw.

---

## 3. Audio, anthem and sheet-music image

| Output                                           | Source in `media-source/`                                                                                     | Details                                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `public/media/audio/seigneur-de-la-danse.mp3`    | `Song collection/Seigneur de la Danse.mp3`                                                                    | Duration 107.3 s (displayed 1:47), 128 kbps, 44.1 kHz mono, 1,718,274 bytes; copied unchanged. No title/artist tags existed. |
| `public/media/audio/safac-buea-anthem.mp3`       | `safac-anthem/We see God's love in all we do ｜ St. Francis of Assisi Choir🪺 ⧸ Choir Anthem-Ka-iacInabM.mp3` | Duration 187.3 s (displayed 3:07), 126 kbps, 48 kHz stereo, 2,948,444 bytes; copied unchanged. No title/artist tags existed. |
| `public/media/songs/i-believe-in-god-sheet.webp` | `Song collection/WhatsApp Image 2026-12-28 at 4.53.52 PM.jpeg`                                                | 768×1024, 86,862 bytes. Visible text: “I BELIEVE IN GOD”, “By Tony Dieme”, “Key E”, “time 4/4 Allegretto”.                   |

The anthem MP3 is paired on `/music` with the supplied anthem PDF (see §4); its title, credits, key and time signature are read from the visible sheet header, not from the filename alone.

---

## 4. Song and anthem PDF library

**Published:** 166 PDFs in `public/media/songs/` (168 MiB total): 165 collection PDFs from `media-source/Song collection/` plus `safac-buea-anthem.pdf` from `media-source/safac-anthem/SAFAC Anthem.pdf`. All are catalogued A–Z in `src/content/songs.ts`. Collection titles derive from the source filenames; a few casing/spacing fixes were applied, but no composer, date or event was added beyond the filename. The anthem title and credits come from the visible sheet header. Page counts in `songs.ts` were read from the published files with `pdfinfo`.

**Compressed with Ghostscript `/ebook`:** `sacred-masses-in.pdf` (115 pages), `000-hymnbook-of-st-joseph-mill-hill-bamenda-13-5x20cm.pdf` (132 pages), `holy-week-companion-2022-240311-165940.pdf` (49 pages). All others are byte copies of the supplied PDFs. Legibility was checked visually before accepting the compressed files.

**Excluded entirely:** `Company-Rules.pdf`, `Daniella_CatchUp_Assessment (1).pdf`, `Eric-Jorgenson_The-Almanack-of-Naval-Ravikant_Final.pdf`, `Yannick Contract_043551.pdf`, `CAMEROON HYMNAL.docx`.

**Exact duplicate pairs removed (SHA-256, one kept):** `HOLY HOLY BY JUDE NNAM_1.pdf`, `MASS OF OUR LADY OF GRACE-1.pdf`, `St Leo the Great-1.pdf`, `mass-in-honor-of-st-anthony-mary.pdf`, `mass-in-honour-of-st-philomena-2.pdf`, `mass-of-divine-the-mercy.pdf`, `sanctus-halogen.pdf`.

The source column below names files in `media-source/Song collection/` unless a different folder is shown.

| Published slug                                                           | Source filename in `media-source/`                                       | Handling           |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------ |
| `000-hymnbook-of-st-joseph-mill-hill-bamenda-13-5x20cm.pdf`              | `000 HYMNBOOK OF ST JOSEPH - MILL HILL BAMENDA 13-5x20cm.pdf`            | Ghostscript /ebook |
| `3rd-sunday-of-advent-year-b-2.pdf`                                      | `3rd Sunday of Advent, Year B 2.pdf`                                     | copy               |
| `950-mass-dedicated-to-orphans.pdf`                                      | `950_Mass Dedicated to Orphans.pdf`                                      | copy               |
| `a-nti-kute-ngol-kyrie-in-ewondo.pdf`                                    | `a-nti-kute-ngol-kyrie-in-ewondo.pdf`                                    | copy               |
| `agnus-dei-ambroise-amon.pdf`                                            | `agnus-dei-ambroise-amon.pdf`                                            | copy               |
| `all-hail-immanuel.pdf`                                                  | `all-hail-immanuel.pdf`                                                  | copy               |
| `and-the-glory-of-the-lord-from-messiah-george-frideric-handel.pdf`      | `and-the-glory-of-the-lord-from-messiah-george-frideric-handel.pdf`      | copy               |
| `angels-we-have-heard-on-high-1.pdf`                                     | `Angels we have heard on high_1.pdf`                                     | copy               |
| `asalamalekum-james-varrick-armaah.pdf`                                  | `asalamalekum-james-varrick-armaah.pdf`                                  | copy               |
| `asalamalekum.pdf`                                                       | `asalamalekum.pdf`                                                       | copy               |
| `aseda-nnwom-james-varrick-armaah.pdf`                                   | `aseda-nnwom-james-varrick-armaah.pdf`                                   | copy               |
| `aseda-nwom.pdf`                                                         | `aseda-nwom.pdf`                                                         | copy               |
| `awa-father-1.pdf`                                                       | `Awa Father_1.pdf`                                                       | copy               |
| `beautiful-queen-of-peace.pdf`                                           | `Beautiful Queen of Peace .pdf`                                          | copy               |
| `because-he-lives.pdf`                                                   | `because-he-lives.pdf`                                                   | copy               |
| `before-the-angels.pdf`                                                  | `BEFORE THE ANGELS.pdf`                                                  | copy               |
| `burst-into-song-shout-of-praise.pdf`                                    | `Burst into song Shout of Praise.pdf`                                    | copy               |
| `cameroon-anthem.pdf`                                                    | `cameroon-anthem.pdf`                                                    | copy               |
| `cameroon-hymnal.pdf`                                                    | `Cameroon Hymnal 🇨🇲 .pdf`                                                | copy               |
| `christ-perfect-sacrifice.pdf`                                           | `Christ Perfect sacrifice.pdf`                                           | copy               |
| `christmas-eve-midnight-mass.pdf`                                        | `Christmas eve (midnight Mass).pdf`                                      | copy               |
| `christo-a-tondi-mba-na-mase-oa-par-john-manyak.pdf`                     | `christo-a-tondi-mba-na-mase-oa-par-john-manyak.pdf`                     | copy               |
| `credo-in-unum-deum-2.pdf`                                               | `credo-in-unum-deum-2.pdf`                                               | copy               |
| `credo-in-unum-deum-m.pdf`                                               | `credo-in-unum-deum-m.pdf`                                               | copy               |
| `credo-in-unum-deum.pdf`                                                 | `credo-in-unum-deum.pdf`                                                 | copy               |
| `cwa-anthem.pdf`                                                         | `cwa-anthem.pdf`                                                         | copy               |
| `doctor-jesus.pdf`                                                       | `doctor-jesus.pdf`                                                       | copy               |
| `duma-e-a-ntondondobe-gloria-en-ewonda.pdf`                              | `duma-e-a-ntondondobe-gloria-en-ewonda.pdf`                              | copy               |
| `e-sangsu.pdf`                                                           | `E_sangsu.pdf`                                                           | copy               |
| `eic-2024-set-piece.pdf`                                                 | `EIC 2024 Set Piece.pdf`                                                 | copy               |
| `engongol-kyrie-en-ewondo.pdf`                                           | `engongol-kyrie-en-ewondo.pdf`                                           | copy               |
| `epiphany-of-the-lord.pdf`                                               | `Epiphany of the Lord_.pdf`                                              | copy               |
| `f-marian-hymns.pdf`                                                     | `F - Marian Hymns.pdf`                                                   | copy               |
| `fire-burning-in-my-soul.pdf`                                            | `Fire burning in my soul.pdf`                                            | copy               |
| `for-unto-us-a-child-is-born-by-gf-handel.pdf`                           | `For Unto Us a Child Is Born by GF Handel.pdf`                           | copy               |
| `for-unto-us-a-child-is-born.pdf`                                        | `FOR UNTO US A CHILD IS BORN.pdf`                                        | copy               |
| `glossary-of-musical-terms.pdf`                                          | `glossary-of-musical-terms.pdf`                                          | copy               |
| `go-forth-the-mass-is-ended.pdf`                                         | `go-forth-the-mass-is-ended.pdf`                                         | copy               |
| `go-in-peace.pdf`                                                        | `go-in-peace.pdf`                                                        | copy               |
| `great-is-the-lamb.pdf`                                                  | `great-is-the-lamb.pdf`                                                  | copy               |
| `hail-smiling-morn-2.pdf`                                                | `Hail smiling morn.pdf`                                                  | copy               |
| `hail-smiling-morn.pdf`                                                  | `HAIL SMILING MORN.pdf`                                                  | copy               |
| `hark-the-herald-angels-sing.pdf`                                        | `hark the herald angels sing.pdf`                                        | copy               |
| `his-mercy-is-more.pdf`                                                  | `his-mercy-is-more.pdf`                                                  | copy               |
| `holy-holy-holy-mass-of-st-jude-2.pdf`                                   | `holy-holy-holy-mass-of-st-jude-2.pdf`                                   | copy               |
| `holy-holy-holy-mass-of-st-jude.pdf`                                     | `holy-holy-holy-mass-of-st-jude.pdf`                                     | copy               |
| `holy-week-companion-2022-240311-165940.pdf`                             | `HOLY WEEK COMPANION 2022_240311_165940.pdf`                             | Ghostscript /ebook |
| `hosanna-lipem.pdf`                                                      | `hosanna-lipem.pdf`                                                      | copy               |
| `how-excellent-choral-anthem-is-thy-loving-kindness.pdf`                 | `how-excellent-choral-anthem-is-thy-loving-kindness.pdf`                 | copy               |
| `i-am-not-worthy.pdf`                                                    | `I am not Worthy.pdf`                                                    | copy               |
| `i-thank-you-lord.pdf`                                                   | `i-thank-you-lord.pdf`                                                   | copy               |
| `in-love-with-jesus.pdf`                                                 | `in-love-with-jesus.pdf`                                                 | copy               |
| `jesu-joy-of-mans-desiring.pdf`                                          | `Jesu joy of man's desiring.pdf`                                         | copy               |
| `jesus-i-trust-in-you.pdf`                                               | `jesus-i-trust-in-you.pdf`                                               | copy               |
| `joy-like-a-river.pdf`                                                   | `Joy Like a River.pdf`                                                   | copy               |
| `joyful-sounds-melodious-strain.pdf`                                     | `joyful-sounds-melodious-strain.pdf`                                     | copy               |
| `kembo.pdf`                                                              | `kembo.pdf`                                                              | copy               |
| `kyrie-de-angelis.pdf`                                                   | `kyrie-de-angelis.pdf`                                                   | copy               |
| `lamb-of-god-by-chukwujekwu-nweke-24-oct-2025-10-46-52.pdf`              | `LAMB OF GOD By Chukwujekwu Nweke 24-Oct-2025 10-46-52.pdf`              | copy               |
| `lamnso-mass.pdf`                                                        | `lamnso-mass.pdf`                                                        | copy               |
| `latin-mass-of-joy.pdf`                                                  | `latin-mass-of-joy.pdf`                                                  | copy               |
| `latin-masses-and-texts.pdf`                                             | `latin-masses-and-texts.pdf`                                             | copy               |
| `let-us-go-to-the-house-of-god.pdf`                                      | `Let us go to the house of God.pdf`                                      | copy               |
| `like-incense-1.pdf`                                                     | `Like incense-1.pdf`                                                     | copy               |
| `lingala-mass-2.pdf`                                                     | `lingala-mass-2.pdf`                                                     | copy               |
| `lingbovi.pdf`                                                           | `lingbovi.pdf`                                                           | copy               |
| `lord-make-us-ready-1.pdf`                                               | `Lord Make Us Ready (1).pdf`                                             | copy               |
| `louez-dieu-tous-les-peuples-praise-the-lord-all-you-nations.pdf`        | `louez-dieu-tous-les-peuples-praise-the-lord-all-you-nations.pdf`        | copy               |
| `love-at-home.pdf`                                                       | `Love at Home.pdf`                                                       | copy               |
| `mai-tsarki.pdf`                                                         | `mai-tsarki.pdf`                                                         | copy               |
| `mass-dedicated-to-orphans-085902.pdf`                                   | `Mass Dedicated to Orphans_085902.pdf`                                   | copy               |
| `mass-in-honour-of-st-philomena-afumbom-gabriel-tokoh.pdf`               | `mass-in-honour-of-st-philomena-afumbom-gabriel-tokoh.pdf`               | copy               |
| `mass-in-honour-of-st-philomena.pdf`                                     | `mass-in-honour-of-st-philomena.pdf`                                     | copy               |
| `mass-of-divine-mercy.pdf`                                               | `mass-of-divine-mercy.pdf`                                               | copy               |
| `mass-of-eternal-bliss.pdf`                                              | `mass-of-eternal-bliss.pdf`                                              | copy               |
| `mass-of-joy.pdf`                                                        | `mass-of-joy.pdf`                                                        | copy               |
| `mass-of-love.pdf`                                                       | `mass-of-love.pdf`                                                       | copy               |
| `mass-of-our-lady-of-grace.pdf`                                          | `mass-of-our-lady-of-grace.pdf`                                          | copy               |
| `mass-of-our-lady-of-mount-carmel.pdf`                                   | `Mass Of Our Lady Of Mount Carmel.pdf`                                   | copy               |
| `mass-of-saint-jude-holy-holy-holy-jude-nnam.pdf`                        | `mass-of-saint-jude-holy-holy-holy-jude-nnam.pdf`                        | copy               |
| `mass-of-saint-leo-the-great-good.pdf`                                   | `mass-of-saint-leo-the-great-good.pdf`                                   | copy               |
| `mass-of-saint-leo-the-great-tanyi-emmanuel-ketu.pdf`                    | `mass-of-saint-leo-the-great-tanyi-emmanuel-ketu.pdf`                    | copy               |
| `mass-of-saint-leo-the-great.pdf`                                        | `mass-of-saint-leo-the-great.pdf`                                        | copy               |
| `mass-of-saint-maria-goretti.pdf`                                        | `mass-of-saint-maria-goretti.pdf`                                        | copy               |
| `mass-of-saint-peter-damian.pdf`                                         | `mass-of-saint-peter-damian.pdf`                                         | copy               |
| `mass-of-saint-pita-clavier-lamnso.pdf`                                  | `mass-of-saint-pita-clavier-lamnso.pdf`                                  | copy               |
| `mass-of-st-anthony-mary.pdf`                                            | `mass-of-st-anthony-mary.pdf`                                            | copy               |
| `mass-of-st-bonaventure-completed.pdf`                                   | `mass-of-st-bonaventure-completed.pdf`                                   | copy               |
| `mass-of-st-clement.pdf`                                                 | `mass-of-st-clement.pdf`                                                 | copy               |
| `mass-of-st-martin-of-tours.pdf`                                         | `mass-of-st-martin-of-tours.pdf`                                         | copy               |
| `mass-of-the-martyrs-of-uganda.pdf`                                      | `mass-of-the-martyrs-of-uganda.pdf`                                      | copy               |
| `mazu-with-english-translation.pdf`                                      | `mazu-with-english-translation.pdf`                                      | copy               |
| `messe-marie-mere-de-l-eglise-sanctus.pdf`                               | `messe-marie-mere-de-l-eglise-sanctus.pdf`                               | copy               |
| `messe-saint-boniface.pdf`                                               | `messe-saint-boniface.pdf`                                               | copy               |
| `messiah-george-frideric-handel.pdf`                                     | `messiah-george-frideric-handel.pdf`                                     | copy               |
| `messiah.pdf`                                                            | `messiah.pdf`                                                            | copy               |
| `mfumu-wetu-utofwile-luse-lingala.pdf`                                   | `mfumu-wetu-utofwile-luse-lingala.pdf`                                   | copy               |
| `missa-brevis-kyrie.pdf`                                                 | `missa-brevis-kyrie.pdf`                                                 | copy               |
| `missa-caritas.pdf`                                                      | `missa-caritas.pdf`                                                      | copy               |
| `missa-de-angelis-kyrie-harmonised.pdf`                                  | `missa-de-angelis-kyrie-harmonised.pdf`                                  | copy               |
| `missa-ngozi-sanctus-in-igbo.pdf`                                        | `missa-ngozi-sanctus-in-igbo.pdf`                                        | copy               |
| `missa-pro-defunctis-harmony-par-abel-di-marco.pdf`                      | `missa-pro-defunctis-harmony-par-abel-di-marco.pdf`                      | copy               |
| `missa-pro-europa.pdf`                                                   | `missa-pro-europa.pdf`                                                   | copy               |
| `missa-spei-gloria.pdf`                                                  | `missa-spei-gloria.pdf`                                                  | copy               |
| `my-help-comes-from-the-lord-james-varrick-armaah.pdf`                   | `my-help-comes-from-the-lord-james-varrick-armaah.pdf`                   | copy               |
| `my-help-comes-from-the-lord.pdf`                                        | `my-help-comes-from-the-lord.pdf`                                        | copy               |
| `my-story-2.pdf`                                                         | `my-story-2.pdf`                                                         | copy               |
| `my-story-jude-nnam.pdf`                                                 | `my-story-jude-nnam.pdf`                                                 | copy               |
| `my-story.pdf`                                                           | `my-story.pdf`                                                           | copy               |
| `o-purest-of-creatures.pdf`                                              | `O Purest of Creatures.pdf`                                              | copy               |
| `ojochene-mi.pdf`                                                        | `ojochene-mi.pdf`                                                        | copy               |
| `ojochenemi-ojochegbe.pdf`                                               | `ojochenemi-ojochegbe.pdf`                                               | copy               |
| `olisa.pdf`                                                              | `olisa.pdf`                                                              | copy               |
| `one-mane-ntomba-zamba-v.pdf`                                            | `one-mane-ntomba-zamba-v.pdf`                                            | copy               |
| `oroko-bakossi-bayangi.pdf`                                              | `Oroko-Bakossi-Bayangi.pdf`                                              | copy               |
| `pater-noster-from-mass-of-saint-michael-the-archangel.pdf`              | `pater-noster-from-mass-of-saint-michael-the-archangel.pdf`              | copy               |
| `pidgin-mass-of-praise-paul-taku-white.pdf`                              | `pidgin-mass-of-praise-paul-taku-white.pdf`                              | copy               |
| `pidgin-mass-of-praise.pdf`                                              | `pidgin-mass-of-praise.pdf`                                              | copy               |
| `pope-s-mass-gloria.pdf`                                                 | `pope-s-mass-gloria.pdf`                                                 | copy               |
| `pope-s-mass.pdf`                                                        | `pope-s-mass.pdf`                                                        | copy               |
| `praise-to-the-lord-the-almighty.pdf`                                    | `praise-to-the-lord-the-almighty.pdf`                                    | copy               |
| `psalm-new-year-eve.pdf`                                                 | `Psalm New Year eve.pdf`                                                 | copy               |
| `qui-missus.pdf`                                                         | `qui-missus.pdf`                                                         | copy               |
| `re-di-gloria.pdf`                                                       | `re-di-gloria.pdf`                                                       | copy               |
| `requiem-mass-introit.pdf`                                               | `requiem-mass-introit.pdf`                                               | copy               |
| `sacred-masses-in.pdf`                                                   | `sacred-masses-in.pdf`                                                   | Ghostscript /ebook |
| `salvation-has-been-brought-down-1.pdf`                                  | `Salvation Has Been Brought Down_1.pdf`                                  | copy               |
| `salvation-has-been-brought-down-2.pdf`                                  | `Salvation Has Been Brought Down_2.pdf`                                  | copy               |
| `sanctus-2.pdf`                                                          | `sanctus-2.pdf`                                                          | copy               |
| `sanctus-alakazor-steven.pdf`                                            | `sanctus-alakazor-steven.pdf`                                            | copy               |
| `sanctus-from-mass-of-the-celestial-chorus.pdf`                          | `sanctus-from-mass-of-the-celestial-chorus.pdf`                          | copy               |
| `sanctus-from-messe-breve-no.pdf`                                        | `sanctus-from-messe-breve-no.pdf`                                        | copy               |
| `sanctus-liberia.pdf`                                                    | `sanctus-liberia.pdf`                                                    | copy               |
| `sanctus-missa-caelestis-chori.pdf`                                      | `sanctus-missa-caelestis-chori.pdf`                                      | copy               |
| `sanctus-missa-mater-misericodiae.pdf`                                   | `sanctus-missa-mater-misericodiae.pdf`                                   | copy               |
| `sanctus-okeke-charles.pdf`                                              | `sanctus-okeke-charles.pdf`                                              | copy               |
| `sanctus-sadiki-b-anicet.pdf`                                            | `sanctus-sadiki-b-anicet.pdf`                                            | copy               |
| `sanctus.pdf`                                                            | `sanctus.pdf`                                                            | copy               |
| `silent-night-holy-night.pdf`                                            | `Silent Night, Holy Night.pdf`                                           | copy               |
| `sing-some-fine-sing.pdf`                                                | `sing-some-fine-sing.pdf`                                                | copy               |
| `sing-unto-god-from-judas-maccabeus.pdf`                                 | `sing-unto-god-from-judas-maccabeus.pdf`                                 | copy               |
| `sing-unto-god-handel-s-maccabaeus.pdf`                                  | `sing-unto-god-handel-s-maccabaeus.pdf`                                  | copy               |
| `sing-unto-god.pdf`                                                      | `sing-unto-god.pdf`                                                      | copy               |
| `six-masses-according-to-the-new-mass-rites.pdf`                         | `six-masses-according-to-the-new-mass-rites.pdf`                         | copy               |
| `surrender-your-heart-to-jesus.pdf`                                      | `Surrender your heart to Jesus.pdf`                                      | copy               |
| `tar-wor-the-lord-s-prayer-in-lamnso.pdf`                                | `tar-wor-the-lord-s-prayer-in-lamnso.pdf`                                | copy               |
| `thank-you-god-2.pdf`                                                    | `thank-you-god-2.pdf`                                                    | copy               |
| `thanksgiving-of-amazing-grace-1.pdf`                                    | `Thanksgiving of Amazing Grace-1.pdf`                                    | copy               |
| `the-cameroon-national-anthem.pdf`                                       | `the-cameroon-national-anthem.pdf`                                       | copy               |
| `the-gathering-mcdonald.pdf`                                             | `The gathering - McDonald.pdf`                                           | copy               |
| `the-lord-bless-you-and-keep-you-farewell-anthem-with-sevenfold-amy.pdf` | `the-lord-bless-you-and-keep-you-farewell-anthem-with-sevenfold-amy.pdf` | copy               |
| `the-lord-our-enemy-has-slain.pdf`                                       | `The Lord our enemy has slain.pdf`                                       | copy               |
| `the-marv-llous-work-from-the-creation.pdf`                              | `the-marv-llous-work-from-the-creation.pdf`                              | copy               |
| `the-nuptial-blessing.pdf`                                               | `the-nuptial-blessing.pdf`                                               | copy               |
| `this-gift-we-bring-solfa-script.pdf`                                    | `THIS GIFT WE BRING (Solfa Script).pdf`                                  | copy               |
| `to-god-be-the-glory.pdf`                                                | `to-god-be-the-glory.pdf`                                                | copy               |
| `traditional-e-sangsu-pater-en-langue-maka-039-a-cameroun-24534.pdf`     | `traditional-e-sangsu-pater-en-langue-maka-039-a-cameroun-24534.pdf`     | copy               |
| `safac-buea-anthem.pdf`                                                  | `safac-anthem/SAFAC Anthem.pdf`                                          | copy               |
| `we-shall-go-up-into-gods-house.pdf`                                     | `We shall go up into God's house.pdf`                                    | copy               |
| `what-shall-i-render-to-the-lord.pdf`                                    | `what-shall-i-render-to-the-lord.pdf`                                    | copy               |
| `widows-mite.pdf`                                                        | `Widows Mite.pdf`                                                        | copy               |
| `worthy-is-the-lamb-choir-only-v2.pdf`                                   | `Worthy_is_the_Lamb_CHOIR_ONLY_v2.pdf`                                   | copy               |
| `worthy-is-the-lamb-choir-only-v3.pdf`                                   | `Worthy_is_the_Lamb_CHOIR_ONLY_v3.pdf`                                   | copy               |
| `worthy-is-the-lamb-choir-only.pdf`                                      | `Worthy_is_the_Lamb_CHOIR_ONLY.pdf`                                      | copy               |
| `worthy-is-the-lamb-from-messiah.pdf`                                    | `worthy-is-the-lamb-from-messiah.pdf`                                    | copy               |
| `yenim-wo.pdf`                                                           | `yenim-wo.pdf`                                                           | copy               |

---

## 4a. Official emblem

| Output file                                     | Source in `media-source/`                      | Size (px) |  Bytes | Usage                      |
| ----------------------------------------------- | ---------------------------------------------- | --------- | -----: | -------------------------- |
| `src/assets/images/safac-emblem.webp` (no EXIF) | `Logo/safac-logo-original.jpeg` (323×269 JPEG) | 323×269   | 34,460 | Header, footer, About, 404 |

The supplied JPEG's dark corners outside the badge were made transparent so the
emblem sits cleanly on the ivory and navy surfaces; the artwork inside the badge
is unchanged.

## 4b. Supplied social profiles and playlist

| Label                     | URL                                                                        | Usage                  |
| ------------------------- | -------------------------------------------------------------------------- | ---------------------- |
| YouTube channel           | `https://www.youtube.com/@SAFACBueatown`                                   | Footer, Contact, Music |
| TikTok profile            | `https://www.tiktok.com/@safac101`                                         | Footer, Contact        |
| 10th Anniversary playlist | `https://www.youtube.com/playlist?list=PLhgfGRQ99oNViniehkqmzb8rZQBCdTuxZ` | Music                  |

All three are external links (no embedded third-party players). Only the
supplied descriptions are used; no track list, credits or dates were invented.

## 5. Verification

- `media-source/` is in `.gitignore`; no raw uploads are tracked or copied into `dist/`.
- None of the excluded documents or withheld clips appear in `public/media/` or `dist/`.
- Every PDF (166), audio file (2), video (3) and poster (3) referenced from `src/content/` resolves in the production build.
- The anthem MP3 and PDF are byte-identical copies of the supplied files in `media-source/safac-anthem/` (SHA-256 verified).
- All 23 gallery/photo assets are real supplied photographs; the previous nine AI placeholders were deleted.

Back up `media-source/` separately: the raw originals are intentionally not in Git history.
