export type EventCategory = 'Liturgical' | 'Concert' | 'Retreat' | 'Fellowship' | 'Outreach' | 'Anniversary'

export type SafacEvent = {
  id: string
  title: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  time: string
  venue: string
  description: string
  category: EventCategory
  featured?: boolean
}

/**
 * Published events. Intentionally empty until the choir announces dates:
 * an empty, honest state is better than an invented calendar. Add entries in
 * this file and the home page, events page and structured data update together.
 */
export const EVENTS: SafacEvent[] = []

export const EVENT_CATEGORIES: EventCategory[] = [
  'Liturgical',
  'Concert',
  'Retreat',
  'Fellowship',
  'Outreach',
  'Anniversary',
]
