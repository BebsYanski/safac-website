import { ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { SafacEvent } from '../../content/events'
import { formatEventDate, formatEventDay, getUpcomingEvents } from '../../lib/events'
import { Button } from '../ui/Button'

export function UpcomingEvents({ events, compact = false }: { events: SafacEvent[]; compact?: boolean }) {
  const upcoming = getUpcomingEvents(events)

  if (upcoming.length === 0) {
    return (
      <div className={compact ? 'py-8' : 'border-t border-line py-8'}>
        <CalendarDays className="text-gold-500" size={22} aria-hidden="true" />
        <p className="mt-4 font-serif text-2xl text-navy-900">No upcoming events announced yet.</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Announcements of celebrations, concerts and choir gatherings will appear here as the choir publishes them.
        </p>
        {!compact && (
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Button variant="link" to="/contact">
              Contact the choir
            </Button>
            <Button variant="link" to="/invite">
              Invite SAFAC
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <ul className="divide-y divide-line border-t border-line">
      {upcoming.slice(0, compact ? 2 : undefined).map((event) => {
        const { day, month } = formatEventDay(event.date)
        return (
          <li key={event.id} className="flex gap-4 py-5">
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-sm bg-navy-900 text-ivory-50">
              <span className="text-lg leading-none font-semibold">{day}</span>
              <span className="mt-0.5 text-[10px] tracking-wider text-gold-300">{month}</span>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-wide text-gold-700 uppercase">{event.category}</p>
              <h3 className="mt-0.5 font-serif text-xl leading-tight font-semibold text-navy-900">{event.title}</h3>
              <p className="mt-1 text-xs text-muted">
                {formatEventDate(event.date)} · {event.time} · {event.venue}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{event.description}</p>
            </div>
          </li>
        )
      })}
      {compact && upcoming.length > 2 && (
        <li className="pt-4">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-navy-900 underline decoration-gold-500 underline-offset-4"
          >
            See all events <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </li>
      )}
    </ul>
  )
}
