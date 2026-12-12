import type { SafacEvent } from '../content/events'
import { todayISO } from './validation'

export function sortEvents(events: SafacEvent[]): SafacEvent[] {
  return [...events].sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title))
}

export function getUpcomingEvents(events: SafacEvent[], now: Date = new Date()): SafacEvent[] {
  const today = todayISO(now)
  return sortEvents(events.filter((event) => event.date >= today))
}

export function getPastEvents(events: SafacEvent[], now: Date = new Date()): SafacEvent[] {
  const today = todayISO(now)
  return sortEvents(events.filter((event) => event.date < today)).reverse()
}

export function parseEventDate(date: string): Date {
  // Noon local time keeps the calendar day stable across time zones.
  return new Date(`${date}T12:00:00`)
}

export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parseEventDate(date))
}

export function formatEventDay(date: string): { day: string; month: string } {
  const parsed = parseEventDate(date)
  return {
    day: new Intl.DateTimeFormat('en-GB', { day: '2-digit' }).format(parsed),
    month: new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(parsed).toUpperCase(),
  }
}
