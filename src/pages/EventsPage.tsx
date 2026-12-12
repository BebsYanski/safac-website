import { PlayCircle } from 'lucide-react'

import { UpcomingEvents } from '../components/events/UpcomingEvents'
import { Gallery } from '../components/gallery/Gallery'
import { Button } from '../components/ui/Button'
import { ImageDisclosure } from '../components/ui/Notice'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { EVENTS } from '../content/events'
import { VIDEO_CATEGORIES } from '../content/gallery'
import { IMG } from '../content/images'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { formatEventDate, getUpcomingEvents } from '../lib/events'

export function EventsPage() {
  useDocumentMeta({
    title: 'Events & Gallery',
    description:
      'Upcoming celebrations, performances, rehearsals and outreach from the life of SAFAC, with a photo and video gallery.',
    path: '/events',
  })

  const upcoming = getUpcomingEvents(EVENTS)
  const featured = upcoming.find((event) => event.featured) ?? upcoming[0]

  return (
    <>
      <PageHero
        label="Events & Gallery"
        title={
          <>
            Moments of faith, <span className="text-gold-300 italic">music and fellowship.</span>
          </>
        }
        intro="Celebrations, performances, rehearsals and outreach from the life of the choir."
        image={IMG.celebration}
        priority
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-sm bg-navy-900">
            <img
              src={IMG.performance.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-navy-950/40" />
            <div className="relative flex min-h-[380px] flex-col justify-end p-8 sm:p-10">
              {featured ? (
                <>
                  <span className="w-fit rounded border border-gold-400/70 px-2 py-1 text-xs text-gold-300">
                    {featured.category}
                  </span>
                  <p className="mt-6 text-sm text-gold-300">Featured event</p>
                  <h2 className="mt-2 max-w-lg font-serif text-4xl leading-tight font-semibold text-ivory-50 sm:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm text-ivory-50/80">
                    {formatEventDate(featured.date)} · {featured.time} · {featured.venue}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-50/75">{featured.description}</p>
                </>
              ) : (
                <>
                  <span className="w-fit rounded border border-dashed border-gold-400/70 px-2 py-1 text-xs text-gold-300">
                    No event published yet
                  </span>
                  <p className="mt-6 text-sm text-gold-300">Featured event</p>
                  <h2 className="mt-2 max-w-lg font-serif text-4xl leading-tight font-semibold text-ivory-50 sm:text-5xl">
                    The choir’s next featured celebration will appear here.
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-50/75">
                    When SAFAC announces an event, its title, date, venue and details will be shown in this space.
                  </p>
                </>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy-900">Upcoming events</h2>
            <div className="mt-6">
              <UpcomingEvents events={EVENTS} />
            </div>
          </div>
        </div>
        <ImageDisclosure className="mt-6" />
      </section>

      <section className="border-t border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading kicker="Photo gallery" title="From the life of the choir." />
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Filter by the kinds of moments that shape SAFAC’s year.
            </p>
          </div>
          <Gallery />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeading
          kicker="Video gallery"
          title="Hear the choir."
          intro="Recordings of SAFAC at the liturgy and in performance will be published here."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {VIDEO_CATEGORIES.map((category) => (
            <div
              key={category}
              className="flex aspect-video flex-col items-center justify-center rounded-sm border border-dashed border-navy-900/20 bg-ivory-100 text-center"
            >
              <PlayCircle size={30} className="text-navy-900/30" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-navy-900">{category}</p>
              <p className="text-xs text-muted">Video coming soon</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="navy" to="/invite">
            Invite SAFAC to your event
          </Button>
          <Button variant="outline-dark" to="/contact">
            Contact the choir
          </Button>
        </div>
      </section>
    </>
  )
}
