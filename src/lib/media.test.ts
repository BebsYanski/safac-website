import { describe, expect, it } from 'vitest'

import { filterSongs, formatDuration, formatFileSize, normalizeSearch } from './media'

const songs = [
  { title: 'Mass of Joy', file: 'media/songs/mass-of-joy.pdf', pages: 6, bytes: 3_000_000 },
  { title: 'Seigneur de la Danse', file: 'media/songs/seigneur.mp3', pages: 1, bytes: 1_700_000 },
  { title: "Pope's Mass - Gloria", file: 'media/songs/pope.pdf', pages: 1, bytes: 300 * 1024 },
]

describe('normalizeSearch', () => {
  it('lowercases, trims and strips accents', () => {
    expect(normalizeSearch('  Séigneur  ')).toBe('seigneur')
  })
})

describe('filterSongs', () => {
  it('returns every song for an empty query', () => {
    expect(filterSongs(songs, '   ')).toHaveLength(3)
  })

  it('matches all terms in the title regardless of order and case', () => {
    expect(filterSongs(songs, 'joy mass').map((song) => song.title)).toEqual(['Mass of Joy'])
  })

  it('matches case and apostrophes', () => {
    expect(filterSongs(songs, 'POPES gloria').map((song) => song.title)).toEqual(["Pope's Mass - Gloria"])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterSongs(songs, 'unknown')).toEqual([])
  })
})

describe('formatFileSize', () => {
  it('formats kilobytes and megabytes', () => {
    expect(formatFileSize(300 * 1024)).toBe('300 KB')
    expect(formatFileSize(1_700_000)).toBe('1.6 MB')
    expect(formatFileSize(21_688 * 1024)).toBe('21 MB')
  })
})

describe('formatDuration', () => {
  it('formats seconds as minutes and zero-padded seconds', () => {
    expect(formatDuration(107)).toBe('1:47')
    expect(formatDuration(187)).toBe('3:07')
    expect(formatDuration(30)).toBe('0:30')
  })
})
