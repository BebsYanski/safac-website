import { ArrowRight, ChevronDown } from 'lucide-react'

import { Button } from '../components/ui/Button'
import { Emblem } from '../components/ui/Emblem'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { GOVERNANCE_FACTS, IDENTITY_ROWS, MISSION, VALUES, VISION } from '../content/about'
import { IMG } from '../content/images'
import { OFFICES } from '../content/officers'
import { SITE } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Who SAFAC is: a Catholic music ministry in the spirit of St. Francis of Assisi, serving St. Anthony of Padua Parish, Buea Town, and governed by its Constitution.',
    path: '/about',
  })

  return (
    <>
      <PageHero
        label="About SAFAC"
        title={
          <>
            A family of believers,
            <br />
            <span className="text-gold-300 italic">united in song.</span>
          </>
        }
        intro={`The St. Francis of Assisi Choir serves ${SITE.parish}, Buea Town, as a Catholic music ministry — praying, serving and growing together through music.`}
        image={IMG.welcome}
        priority
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <Reveal>
          <SectionHeading kicker="Who we are" title="Choristers in the spirit of Saint Francis." />
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-muted">
            <p>
              SAFAC is a community of Catholic Christians who share a love of liturgical music and a desire to praise
              God with their voices. We sing at the liturgy of our parish, and we accompany the faithful at the moments
              that matter most in their lives.
            </p>
            <p>
              Our patron, Saint Francis of Assisi, gives us our spirit: simplicity, joy in creation, and peace offered
              to everyone we meet. That spirit is written into our motto — Peace, Goodness, Fraternity — and into the
              way we care for one another as members.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="border-t-2 border-navy-900 pt-6">
            <h3 className="font-serif text-2xl font-semibold text-navy-900">Our identity</h3>
            <dl className="mt-6 divide-y divide-line">
              {IDENTITY_ROWS.map(([label, value]) => (
                <div key={label} className="grid gap-0.5 py-3.5 text-[15px] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              kicker="Our mission"
              title="What we exist to do."
              intro="Drawn directly from the aims in Article III of the SAFAC Constitution."
            />
            <ul className="mt-10 space-y-5">
              {MISSION.map((item) => (
                <li key={item} className="flex gap-4 text-[16px] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-gold-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-14">
            <div className="bg-navy-900 p-8 text-ivory-50 sm:p-12">
              <p className="text-sm text-gold-300">Our vision</p>
              <p className="mt-5 font-serif text-3xl leading-snug sm:text-4xl">{VISION}</p>
              <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-relaxed text-ivory-50/60">
                This vision is an aspirational reading of the choir’s documented aims, not wording from the SAFAC
                Constitution.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading kicker="Our core values" title="What shapes how we sing, serve and live." />
        <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <Reveal key={value.name} delay={(index % 4) * 0.04} className="border-t border-line py-7">
              <h3 className="font-serif text-[1.7rem] font-semibold text-navy-900">{value.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{value.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <SectionHeading
                kicker="Governance"
                title="Ordered in service, accountable to one another."
                intro="The Constitution entrusts the choir to an Executive Committee and a General Assembly, with clear terms, meetings and quorum."
              />
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {GOVERNANCE_FACTS.map((fact) => (
                  <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd className="text-[15px] text-navy-900">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="navy" to="/constitution">
                  Explore the Constitution <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-3xl font-semibold text-navy-900">The Executive Committee</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                The offices below are defined by Articles VI and VII. Current officer names are not published until the
                choir supplies a verified list.
              </p>
              <div className="mt-6 border-b border-line">
                {OFFICES.map((office) => (
                  <details key={office.title} className="group border-t border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-xl font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                      {office.title}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-gold-700 transition-transform duration-150 group-open:rotate-180"
                      />
                    </summary>
                    <p className="pb-5 text-[15px] leading-relaxed text-muted">{office.duty}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 text-ivory-50">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[auto_1fr] lg:gap-24">
          <div className="flex justify-center">
            <Emblem size={220} />
          </div>
          <div>
            <p className="text-sm text-gold-300">Our motto</p>
            <p className="mt-4 font-serif text-3xl font-semibold tracking-[0.1em] uppercase sm:text-5xl xl:text-6xl">
              Peace&nbsp;<span className="text-gold-400">·</span> Goodness&nbsp;
              <span className="text-gold-400">·</span> Fraternity
            </p>
            <div className="mt-12 border-t border-white/15 pt-8">
              <p className="text-sm text-gold-300">Our salutation</p>
              <p className="mt-3 font-serif text-2xl text-ivory-50/90 italic sm:text-3xl">“{SITE.salutation}.”</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/60">
                Spoken among choristers as a greeting, it is also a promise — that every voice in SAFAC is first an
                offering to God.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:gap-20">
        <img
          src={IMG.celebration.src}
          alt={IMG.celebration.alt}
          className="aspect-[4/3] w-full rounded-sm object-cover"
          loading="lazy"
          decoding="async"
        />
        <div>
          <SectionHeading
            kicker="Our parish"
            title={`At home in ${SITE.parish}.`}
            intro="SAFAC belongs to the life of the parish. It is here that we rehearse, here that we sing for the liturgy, and from here that we go out to serve the wider community — always in communion with the parish and the Church."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="navy" to="/ministry">
              See our ministry <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="outline-dark" to="/contact">
              Find us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
