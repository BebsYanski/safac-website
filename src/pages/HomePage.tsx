import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { UpcomingEvents } from '../components/events/UpcomingEvents'
import { Button } from '../components/ui/Button'
import { RehearsalCard } from '../components/ui/RehearsalNote'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { EVENTS } from '../content/events'
import { ACTIVITIES, AIMS, IDENTITY_THREADS, ROMAN_NUMERALS } from '../content/home'
import { IMG, type ImageKey } from '../content/images'
import { SITE } from '../content/site'
import { SONGS } from '../content/songs'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const galleryPreview: ImageKey[] = [
  'uniformGroupOutdoor',
  'celebration',
  'performance',
  'uniformIndoorWide',
  'outreach',
  'welcome',
]

export function HomePage() {
  useDocumentMeta({
    title: 'SAFAC — St. Francis of Assisi Choir, Buea Town',
    description:
      'The St. Francis of Assisi Choir (SAFAC) is a Catholic music ministry in Buea Town, Cameroon. United in faith, inspired by music, called to serve.',
    path: '/',
  })

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950">
        <img
          src={IMG.hero.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/35" />
        <div className="mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-5 pt-28 pb-10 sm:px-8 md:min-h-[760px]">
          <Reveal>
            <p className="max-w-xl text-xs font-medium tracking-[0.28em] text-gold-300 uppercase sm:text-sm">
              St. Francis of Assisi Choir · Buea Town
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[2.9rem] leading-[1.02] font-semibold text-ivory-50 sm:text-7xl lg:text-[5.5rem]">
              United in Faith.
              <br />
              Inspired by Music.
              <br />
              <span className="text-gold-300 italic">Called to Serve.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory-50/85 sm:text-lg">
              We are a community of Catholic Christians using the gift of our voices to praise God, enrich the liturgy
              and spread the message of love, peace and fraternity through music.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/about">
                Discover Our Choir <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button variant="outline-light" to="/membership">
                Join SAFAC
              </Button>
            </div>
          </Reveal>

          <div className="mt-16 flex items-center gap-4 border-t border-white/15 pt-6 sm:gap-6 md:mt-24">
            <p className="font-serif text-lg tracking-[0.2em] text-ivory-50 uppercase sm:text-2xl">
              Peace <span className="text-gold-400">—</span> Goodness <span className="text-gold-400">—</span>{' '}
              Fraternity
            </p>
            <span className="hidden text-xs text-ivory-50/55 md:ml-auto md:block">Official motto</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <img
            src={IMG.welcome.src}
            alt={IMG.welcome.alt}
            className="aspect-[4/5] w-full rounded-sm object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="mt-4 lg:absolute lg:right-[-1.5rem] lg:bottom-[-1.5rem] lg:mt-0 lg:w-80">
            <RehearsalCard tone="dark" />
          </div>
        </Reveal>
        <Reveal delay={0.05} className="pt-4 lg:pt-0">
          <SectionHeading kicker={`${SITE.parish}, Buea Town`} title="Welcome to SAFAC" />
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-muted">
            <p>
              The St. Francis of Assisi Choir is a Catholic music ministry rooted in the life of {SITE.parish}, Buea
              Town. Week by week we lead the faithful in song, and carry that song into the celebrations of families and
              the wider community.
            </p>
            <p>
              For us, music is more than performance. It is <span className="text-navy-900">prayer</span> offered with
              the whole heart, <span className="text-navy-900">evangelization</span> that reaches where words alone
              cannot, <span className="text-navy-900">service</span> to the Church, and{' '}
              <span className="text-navy-900">fellowship</span> among those who share it.
            </p>
          </div>
          <div className="mt-8">
            <Button variant="link" to="/about">
              Read our story <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <SectionHeading kicker="Our identity" title="Four threads, one calling." />
          <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {IDENTITY_THREADS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04} className="bg-ivory-100 py-8 sm:px-6 lg:first:pl-0">
                <span className="block h-px w-10 bg-gold-500" />
                <h3 className="mt-6 font-serif text-2xl font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy-900 text-ivory-50">
        <img
          src={IMG.candles.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-y-0 right-0 -z-10 hidden h-full w-1/2 object-cover opacity-30 lg:block"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-navy-900/40 lg:block" />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading
            tone="dark"
            kicker="Our mission"
            title={
              <>
                More Than a Choir.
                <br />A Family United by Faith.
              </>
            }
            intro="Our aims, as set out in Article III of the SAFAC Constitution, in plain words."
          />
          <ol className="mt-14 grid max-w-4xl gap-x-14 gap-y-8 md:grid-cols-2">
            {AIMS.map((aim, index) => (
              <li key={aim} className="flex gap-5 border-t border-white/15 pt-5">
                <span className="w-8 shrink-0 font-serif text-xl text-gold-400 italic">{ROMAN_NUMERALS[index]}</span>
                <span className="text-[16px] leading-relaxed text-ivory-50/85">{aim}</span>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <Button variant="outline-light" to="/constitution">
              Read the Constitution
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker="Discover our activities" title="Where you will find us." />
          <Button variant="outline-dark" to="/ministry">
            Explore our ministry
          </Button>
        </div>
        <div className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[270px] lg:grid-cols-3">
          {ACTIVITIES.map((activity, index) => {
            const image = IMG[activity.image]
            return (
              <Link
                key={activity.title}
                to={activity.path}
                className={`group relative overflow-hidden rounded-sm bg-navy-900 text-left ${activity.span}`}
              >
                <img
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] group-hover:opacity-90"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-navy-950/50" />
                <div className="relative flex h-full flex-col justify-end p-6">
                  <h3
                    className={`font-serif font-semibold text-ivory-50 ${
                      index === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'
                    }`}
                  >
                    {activity.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory-50/80">{activity.text}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20">
          <div className="max-w-2xl">
            <SectionHeading
              kicker="Music library"
              title="Songs from our choir."
              intro={`Browse ${SONGS.length} sheet-music PDFs, songbooks and recordings shared with the choir, including the SAFAC Buea Anthem.`}
            />
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button variant="navy" to="/music">
              Explore the music library <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100">
        <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
          <img
            src={IMG.fellowship.src}
            alt={IMG.fellowship.alt}
            className="h-72 w-full object-cover sm:h-96 lg:h-full"
            loading="lazy"
            decoding="async"
          />
          <div className="px-5 py-16 sm:px-12 md:py-24 lg:px-16">
            <SectionHeading kicker="Join our family" title="Your Voice Has a Purpose." />
            <p className="mt-6 max-w-lg font-serif text-2xl leading-snug text-navy-800 italic">
              “Do you love music? Do you desire to serve God through song? Join a family where faith, friendship and
              musical growth come together.”
            </p>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">
              Membership is open to Catholic Christians interested in liturgical music. No audition is required to
              express your interest — simply reach out and come to know us.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button variant="navy" to="/membership">
                Become a Chorister <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading kicker="Events & gallery" title="Upcoming with SAFAC" />
            <div className="mt-8">
              <UpcomingEvents events={EVENTS} compact />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
              <Button variant="link" to="/events">
                All events <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button variant="link" to="/invite">
                Invite SAFAC to your event
              </Button>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {galleryPreview.map((key, index) => {
                const image = IMG[key]
                return (
                  <Link
                    key={key}
                    to="/events"
                    aria-label="Open the photo gallery"
                    className={`group overflow-hidden rounded-sm bg-ivory-200 ${
                      index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 text-ivory-50">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 md:py-28">
          <p className="text-sm text-gold-300">“{SITE.salutation}.”</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-[1.05] font-semibold sm:text-6xl md:text-7xl">
            Let Every Voice Become a Prayer.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory-50/75">
            Come to know the choir, add your voice to ours, or let us bring sacred music to your celebration.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/about">Discover SAFAC</Button>
            <Button variant="outline-light" to="/membership">
              Join the Choir
            </Button>
            <Button variant="outline-light" to="/invite">
              Invite SAFAC
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
