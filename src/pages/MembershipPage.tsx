import { ArrowRight, ChevronDown } from 'lucide-react'

import { MembershipForm } from '../components/forms/MembershipForm'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { RehearsalNote } from '../components/ui/RehearsalNote'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { IMG } from '../content/images'
import { ALUMNI_BENEFITS, COMMITMENTS, FAQS, MEMBERSHIP_CATEGORIES, OFFERS, STEPS } from '../content/membership'
import { FEES } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const feeRows = [
  { label: 'New registration', value: FEES.registration },
  { label: 'Yearly renewal', value: FEES.annualRenewal },
  { label: 'Monthly dues', value: FEES.monthlyDues },
]

export function MembershipPage() {
  useDocumentMeta({
    title: 'Membership',
    description:
      'Become part of SAFAC: regular, distant and alumni membership, registration details, the observation period and how to join the choir.',
    path: '/membership',
  })

  return (
    <>
      <PageHero
        label="Membership"
        title={
          <>
            Become Part of Something <span className="text-gold-300 italic">Meaningful.</span>
          </>
        }
        intro="If you are a Catholic Christian who loves liturgical music and longs to praise God with your voice, there is a place for you in SAFAC."
        image={IMG.fellowship}
        priority
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="#inquiry">
            Express your interest <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading kicker="Ways to belong" title="Two kinds of membership, one family." />
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="flex flex-col bg-navy-900 p-8 text-ivory-50 sm:p-12">
            <h3 className="font-serif text-4xl font-semibold">Regular Membership</h3>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ivory-50/80">
              Open to Catholic Christians interested in liturgical music and in praising God through their voices.
              Regular members take part fully in the life and ministry of the choir.
            </p>

            <dl className="mt-8 grid gap-4 border-y border-white/15 py-6 sm:grid-cols-3">
              {feeRows.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-ivory-50/60">{row.label}</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-gold-300">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h4 className="font-serif text-2xl text-gold-300">Resident members</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory-50/75">{MEMBERSHIP_CATEGORIES[0].text}</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-gold-300">Distant members</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory-50/75">{MEMBERSHIP_CATEGORIES[1].text}</p>
              </div>
            </div>

            <p className="mt-auto pt-10 text-xs leading-relaxed text-ivory-50/55">
              New members complete an observation period of at least one month before paying the registration fee. The
              full conditions are set out in Article IV of the SAFAC Constitution.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col border border-line bg-ivory-100 p-8 sm:p-12" id="alumni">
            <h3 className="font-serif text-4xl font-semibold text-navy-900">Alumni Membership</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              For former regular members who have relocated, or who no longer take part in day-to-day choir activities,
              but wish to keep their bond with SAFAC.
            </p>
            <div className="mt-6 border-y border-line py-4">
              <p className="text-xs text-muted">Registration</p>
              <p className="mt-1 font-serif text-3xl font-semibold text-navy-900">{FEES.alumniRegistration}</p>
            </div>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-muted">
              {ALUMNI_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold-500" />
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              Alumni are non-voting and not eligible for Executive Committee positions unless they return to regular
              membership.
            </p>
            <div className="mt-auto pt-8">
              <Button variant="outline-dark" href="#inquiry">
                Reconnect as alumni
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading kicker="What membership offers" title="More than a place in the choir stalls." />
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {OFFERS.map((offer) => (
              <li key={offer.title} className="border-t border-line py-6">
                <h3 className="font-serif text-2xl font-semibold text-navy-900">{offer.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{offer.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading kicker="How to join" title="Five steps into the SAFAC family." />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <span aria-hidden="true" className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-line lg:block" />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex gap-5 lg:block">
              <span
                className={`relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-serif text-xl font-semibold ${
                  index === STEPS.length - 1
                    ? 'bg-gold-500 text-navy-950'
                    : 'border border-navy-900/20 bg-ivory-50 text-navy-900'
                }`}
              >
                {index + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-serif text-2xl leading-tight font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl border-l-2 border-gold-500 pl-5 text-sm leading-relaxed text-muted">
          Registration includes a membership card and a copy of the Constitution. A choir uniform may be obtained upon
          registration through the Social Secretary.
        </p>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading kicker="Life together" title="What we ask of one another." />
            <ul className="mt-8 space-y-4">
              {COMMITMENTS.map((commitment) => (
                <li key={commitment} className="flex gap-4 text-[15px] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-gold-500" />
                  {commitment}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              The Constitution sets out attendance expectations, fines and disciplinary procedures. It is given to every
              member on registration.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy-900">Frequently asked questions</h2>
            <div className="mt-6 border-b border-line">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-navy-900 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-gold-700 transition-transform duration-150 group-open:rotate-180"
                    />
                  </summary>
                  <p className="pb-5 text-[15px] leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-navy-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="text-ivory-50">
            <SectionHeading
              tone="dark"
              kicker="Membership inquiry"
              title="Tell us about yourself."
              intro="Share a few details and the choir will be in touch about the next steps."
            />
            <p className="mt-8 border-l-2 border-gold-500 pl-5 text-sm leading-relaxed text-ivory-50/75">
              Submitting this inquiry does not automatically make you a member or register you with the choir.
              Membership follows the observation period and registration in line with SAFAC’s requirements.
            </p>
            <div className="mt-10 border-t border-white/15 pt-8">
              <p className="mb-3 text-sm font-medium text-gold-300">Come and listen first</p>
              <RehearsalNote tone="dark" />
            </div>
          </div>
          <MembershipForm />
        </div>
      </section>
    </>
  )
}
