import { describe, expect, it } from 'vitest'

import type { SafacEvent } from '../content/events'
import { formatEventDate, formatEventDay, getPastEvents, getUpcomingEvents, parseEventDate, sortEvents } from './events'

function event(id: string, date: string, title = id): SafacEvent {
  return {
    id,
    date,
    title,
    time: '3:00 PM',
    venue: 'St. Anthony of Padua Parish, Buea Town',
    description: `${title} description`,
    category: 'Liturgical',
    featured: false,
  }
}

const now = new Date('2026-12-12T10:00:00')

describe('sortEvents', () => {
  it('orders by date, then title, without mutating the input', () => {
    const input = [
      event('b', '2027-02-01', 'Beta'),
      event('a', '2027-01-01', 'Zeta'),
      event('c', '2027-01-01', 'Alpha'),
    ]
    const sorted = sortEvents(input)
    expect(sorted.map((item) => item.id)).toEqual(['c', 'a', 'b'])
    expect(input.map((item) => item.id)).toEqual(['b', 'a', 'c'])
  })
})

describe('getUpcomingEvents', () => {
  it('keeps today and later events', () => {
    const events = [event('past', '2026-12-11'), event('today', '2026-12-12'), event('future', '2027-01-05')]
    expect(getUpcomingEvents(events, now).map((item) => item.id)).toEqual(['today', 'future'])
  })

  it('returns an empty list when nothing is announced', () => {
    expect(getUpcomingEvents([], now)).toEqual([])
  })
})

describe('getPastEvents', () => {
  it('keeps earlier events in reverse chronological order', () => {
    const events = [event('older', '2026-01-01'), event('recent', '2026-12-11'), event('future', '2027-01-01')]
    expect(getPastEvents(events, now).map((item) => item.id)).toEqual(['recent', 'older'])
  })
})

describe('date formatting', () => {
  it('parses at local noon to keep the calendar day stable', () => {
    expect(parseEventDate('2027-01-05').getHours()).toBe(12)
  })

  it('formats long dates in en-GB style', () => {
    expect(formatEventDate('2027-01-05')).toBe('Tuesday, 5 January 2027')
  })

  it('formats the compact day and month badge', () => {
    expect(formatEventDay('2027-01-05')).toEqual({ day: '05', month: 'JAN' })
  })
})
