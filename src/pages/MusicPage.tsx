import { ArrowUpRight, FileText, Music2, Search, X, Youtube } from 'lucide-react'
import { useDeferredValue, useMemo, useState } from 'react'

import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { IMG } from '../content/images'
import { ANTHEM, AUDIO_TRACK, SHEET_MUSIC_IMAGE, SONGS } from '../content/songs'
import { CONTACT, YOUTUBE_HANDLE, YOUTUBE_PLAYLIST, assetUrl } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { filterSongs, formatDuration, formatFileSize } from '../lib/media'

const PAGE_SIZE = 24

export function MusicPage() {
  useDocumentMeta({
    title: 'Music Library',
    description:
      'Browse sheet music, songbooks, recordings, the SAFAC Buea Anthem and a YouTube playlist shared with St. Francis of Assisi Choir (SAFAC), Buea Town.',
    path: '/music',
  })

  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const deferredQuery = useDeferredValue(query)
  const filtered = useMemo(() => filterSongs(SONGS, deferredQuery), [deferredQuery])
  const shown = filtered.slice(0, limit)
  const remaining = filtered.length - shown.length
  const trimmedQuery = query.trim()

  function updateQuery(value: string) {
    setQuery(value)
    setLimit(PAGE_SIZE)
  }

  return (
    <>
      <PageHero
        label="Music Library"
        title={
          <>
            Songs for prayer <span className="text-gold-300 italic">and praise.</span>
          </>
        }
        intro="Browse the sheet music, songbooks and recordings shared with the choir, including the SAFAC Buea Anthem, and open any file to view or print it."
        image={IMG.retreat}
        priority
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="overflow-hidden rounded-sm border border-navy-800 bg-navy-900 text-ivory-50">
          <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
            <div className="p-7 sm:p-10">
              <p className="flex items-center gap-2 text-sm text-gold-300">
                <Music2 size={16} aria-hidden="true" /> Choir anthem
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight font-semibold sm:text-5xl">{ANTHEM.title}</h2>
              <p className="mt-2 font-serif text-xl text-gold-300 italic">{ANTHEM.subtitle}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-50/75">
                The choir’s anthem, with the supplied recording and two-page sheet music.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ivory-50/70">
                Lyrics: {ANTHEM.lyrics} · Music: {ANTHEM.music} · {ANTHEM.detail}
              </p>
              <audio
                controls
                preload="metadata"
                aria-label={`${ANTHEM.title} audio recording`}
                className="mt-7 w-full"
                src={assetUrl(ANTHEM.audioFile)}
              >
                Your browser cannot play this audio.{' '}
                <a href={assetUrl(ANTHEM.audioFile)} className="text-gold-300 underline">
                  Download the recording
                </a>
                .
              </audio>
              <p className="mt-3 text-xs text-ivory-50/70">
                {formatDuration(ANTHEM.audioDurationSeconds)} · MP3 ·{' '}
                <a
                  href={assetUrl(ANTHEM.audioFile)}
                  download
                  className="underline decoration-gold-500 underline-offset-4 hover:text-gold-300"
                >
                  Download audio
                </a>
              </p>
            </div>

            <div className="flex flex-col justify-between border-t border-white/10 bg-navy-950 p-7 sm:p-10 lg:border-t-0 lg:border-l">
              <div>
                <p className="flex items-center gap-2 text-xs tracking-wide text-gold-300 uppercase">
                  <FileText size={14} aria-hidden="true" /> Sheet music
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight font-semibold text-ivory-50">
                  Two-page anthem sheet
                </h3>
                <p className="mt-2 text-sm text-ivory-50/70">
                  PDF · {ANTHEM.pdfPages} pages · {formatFileSize(ANTHEM.pdfBytes)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory-50/70">
                  The supplied sheet includes the lyrics and sol-fa notation.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={assetUrl(ANTHEM.pdfFile)}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${ANTHEM.title} sheet music PDF (opens in a new tab)`}
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-center text-sm font-medium text-navy-950 transition-[background-color,transform] duration-150 ease-[var(--ease-out-soft)] hover:bg-gold-400 active:scale-[0.98]"
                >
                  Open sheet PDF <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Button variant="outline-light" href={assetUrl(ANTHEM.pdfFile)} download>
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col rounded-sm bg-navy-900 p-7 text-ivory-50 sm:p-10">
            <p className="flex items-center gap-2 text-sm text-gold-300">
              <Music2 size={16} aria-hidden="true" /> Listen
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-semibold">{AUDIO_TRACK.title}</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ivory-50/75">
              An audio recording supplied with the choir’s song collection.
            </p>
            <audio
              controls
              preload="metadata"
              aria-label={`${AUDIO_TRACK.title} audio recording`}
              className="mt-7 w-full"
              src={assetUrl(AUDIO_TRACK.file)}
            >
              Your browser cannot play this audio.{' '}
              <a href={assetUrl(AUDIO_TRACK.file)} className="text-gold-300 underline">
                Download the recording
              </a>
              .
            </audio>
            <p className="mt-3 text-xs text-ivory-50/55">
              {formatDuration(AUDIO_TRACK.durationSeconds)} · MP3 ·{' '}
              <a
                href={assetUrl(AUDIO_TRACK.file)}
                download
                className="underline decoration-gold-500 underline-offset-4 hover:text-gold-300"
              >
                Download
              </a>
            </p>
          </div>

          <div className="flex flex-col overflow-hidden rounded-sm border border-line bg-ivory-100 sm:flex-row lg:flex-col">
            <a
              href={assetUrl(SHEET_MUSIC_IMAGE.file)}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${SHEET_MUSIC_IMAGE.title} sheet music image (opens in a new tab)`}
              className="group block shrink-0 overflow-hidden bg-navy-950 sm:w-44 lg:w-full lg:max-h-64"
            >
              <img
                src={assetUrl(SHEET_MUSIC_IMAGE.file)}
                alt={`${SHEET_MUSIC_IMAGE.title} sheet music — ${SHEET_MUSIC_IMAGE.detail}`}
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.02] lg:max-h-64"
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <p className="text-xs tracking-wide text-gold-700 uppercase">From the collection</p>
              <h2 className="mt-2 font-serif text-2xl leading-tight font-semibold text-navy-900">
                {SHEET_MUSIC_IMAGE.title}
              </h2>
              <p className="mt-1 text-sm text-muted">{SHEET_MUSIC_IMAGE.detail}</p>
              <a
                href={assetUrl(SHEET_MUSIC_IMAGE.file)}
                target="_blank"
                rel="noreferrer noopener"
                className="text-link mt-5 inline-flex w-fit items-center gap-1.5 text-sm"
              >
                View sheet music image <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-sm border border-line bg-ivory-50 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm text-gold-700">
              <Youtube size={16} aria-hidden="true" /> On YouTube
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold text-navy-900">
              {YOUTUBE_PLAYLIST.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Choir song renditions from the choir’s 10th anniversary, shared on its YouTube channel ({YOUTUBE_HANDLE}).
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={YOUTUBE_PLAYLIST.url}>
              Open playlist <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="outline-dark" href={CONTACT.youtube}>
              YouTube channel
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Sheet music & song files"
              title="Browse the collection."
              intro="Open any title to view or print its PDF. Titles come from the supplied collection filenames; the anthem title comes from its sheet."
            />
            <p className="rounded-full border border-line bg-ivory-50 px-4 py-2 text-sm text-navy-900">
              {SONGS.length} PDF titles
            </p>
          </div>

          <div className="mt-10 max-w-xl">
            <label htmlFor="song-search" className="text-sm font-medium text-navy-900">
              Search the collection
            </label>
            <div className="relative mt-2">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
              />
              <input
                id="song-search"
                type="search"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Search titles"
                className="w-full rounded-full border border-line bg-ivory-50 py-3 pr-12 pl-11 text-[15px] text-navy-900 placeholder:text-muted/70 focus:border-navy-900 [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-navy-900/5 hover:text-navy-900"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
            {trimmedQuery
              ? `${filtered.length} ${filtered.length === 1 ? 'title' : 'titles'} found for “${trimmedQuery}”.`
              : `Showing all ${SONGS.length} titles, A to Z.`}
          </p>

          {shown.length === 0 ? (
            <div className="mt-10 flex flex-col items-center rounded-sm border border-dashed border-line bg-ivory-50 px-6 py-16 text-center">
              <FileText size={26} className="text-gold-500" aria-hidden="true" />
              <p className="mt-4 font-serif text-2xl text-navy-900">No songs match that search.</p>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Try a shorter word or clear the search to see every title.
              </p>
              <Button variant="outline-dark" onClick={() => updateQuery('')} className="mt-6">
                Clear search
              </Button>
            </div>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {shown.map((song) => (
                <li
                  key={song.file}
                  className="flex min-w-0 flex-col rounded-sm border border-line bg-ivory-50 p-5 transition-[border-color,box-shadow] duration-150 hover:border-navy-900/30 hover:shadow-[0_10px_30px_-24px_rgba(8,18,42,0.7)]"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <FileText size={18} className="mt-1 shrink-0 text-gold-700" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="text-[17px] leading-snug font-medium break-words text-navy-900">{song.title}</h3>
                      <p className="mt-1.5 text-xs text-muted">
                        PDF · {song.pages} {song.pages === 1 ? 'page' : 'pages'} · {formatFileSize(song.bytes)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto pt-5">
                    <a
                      href={assetUrl(song.file)}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${song.title} PDF (opens in a new tab)`}
                      className="text-link inline-flex items-center gap-1.5 text-sm font-medium"
                    >
                      Open PDF <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {remaining > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="outline-dark"
                onClick={() => setLimit((current) => current + PAGE_SIZE)}
                aria-label={`Show ${Math.min(PAGE_SIZE, remaining)} more song titles`}
              >
                Show {Math.min(PAGE_SIZE, remaining)} more
              </Button>
              <p className="text-xs text-muted">
                Showing {shown.length} of {filtered.length}
              </p>
            </div>
          )}

          <p className="mt-12 max-w-3xl border-l-2 border-gold-500 pl-5 text-xs leading-relaxed text-muted">
            Sheet music and recordings remain the property of their respective creators and rights holders. File titles
            come from the supplied collection; page counts and sizes are read from each file.
          </p>
        </div>
      </section>
    </>
  )
}
