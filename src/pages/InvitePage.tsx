import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { InviteForm } from '../components/forms/InviteForm'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { IMG } from '../content/images'
import { NEXT_STEPS, OCCASIONS, TERMS } from '../content/invite'
import { FEES } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function InvitePage() {
  useDocumentMeta({
    title: 'Invite SAFAC',
    description:
      'Invite the St. Francis of Assisi Choir to sing at a Mass, wedding, funeral, jubilee or other approved occasion in Buea and beyond.',
    path: '/invite',
  })

  return (
    <>
      <PageHero
        label="Invite SAFAC"
        title={
          <>
            Make Your Celebration More Meaningful <span className="text-gold-300 italic">With Music.</span>
          </>
        }
        intro="SAFAC may be invited to sing at appropriate religious, social and ceremonial occasions — bringing prayerful, well-prepared sacred music to the moments that matter to you."
        image={IMG.celebration}
        priority
      >
        <div className="mt-9">
          <Button href="#invitation">
            Send an invitation <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            kicker="Occasions we serve"
            title="Music for worship and for life’s great moments."
            intro="Every invitation is considered in light of the choir’s ministry and its commitments to the parish."
          />
          <ul className="divide-y divide-line border-y border-line">
            {OCCASIONS.map((occasion) => (
              <li key={occasion.title} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                <h3 className="font-serif text-2xl font-semibold text-navy-900">{occasion.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{occasion.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div>
              <SectionHeading kicker="What to know" title="Arrangements, plainly." />
              <div className="mt-8 border-l-2 border-gold-500 bg-ivory-50 p-6">
                <p className="text-xs text-muted">Service fee for non-member events</p>
                <p className="mt-1 font-serif text-3xl font-semibold text-navy-900">{FEES.invitationRange}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Determined by the Executive Committee based on duration, distance, chorister numbers and transport.
                </p>
              </div>
            </div>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {TERMS.map((term) => (
                <div key={term.title}>
                  <span className="block h-px w-10 bg-gold-500" />
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">{term.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{term.text}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-10 max-w-4xl text-xs leading-relaxed text-muted">
            These arrangements summarise Articles XVIII and XIX of the SAFAC Constitution. The Constitution remains the
            authoritative text. Submitting an enquiry does not confirm a booking.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeading kicker="What happens next" title="From enquiry to celebration." />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-5">
              <span className="font-serif text-xl text-gold-700 italic">0{index + 1}</span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="invitation" className="border-t border-line bg-ivory-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <SectionHeading
              kicker="Invitation inquiry"
              title="Tell us about your occasion."
              intro="The more we know, the better we can prepare. The choir will respond to discuss availability and arrangements."
            />
            <img
              src={IMG.performance.src}
              alt={IMG.performance.alt}
              className="mt-10 hidden aspect-[4/3] w-full rounded-sm object-cover lg:block"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-8 text-sm leading-relaxed text-muted">
              Organising a choir event, not an invitation?{' '}
              <Link to="/membership" className="text-link">
                Membership details
              </Link>{' '}
              explain how to join.
            </p>
          </div>
          <InviteForm />
        </div>
      </section>
    </>
  )
}
