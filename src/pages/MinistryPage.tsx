import { ArrowRight } from 'lucide-react'

import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { RehearsalCard } from '../components/ui/RehearsalNote'
import { Reveal } from '../components/ui/Reveal'
import { IMG } from '../content/images'
import { MINISTRIES } from '../content/ministry'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function MinistryPage() {
  useDocumentMeta({
    title: 'Our Ministry',
    description:
      'SAFAC’s ministry: liturgical music, evangelization, musical training, cultural expression, community outreach and spiritual development.',
    path: '/ministry',
  })

  return (
    <>
      <PageHero
        label="Our Ministry"
        title={
          <>
            Music offered as <span className="text-gold-300 italic">prayer and service.</span>
          </>
        }
        intro="From the Sunday liturgy to the bedside of a grieving family, SAFAC’s ministry takes many forms. Each one begins with the same desire: to praise God and serve His people."
        image={IMG.performance}
        priority
      >
        <nav aria-label="Ministry sections" className="mt-10 flex flex-wrap gap-2">
          {MINISTRIES.map((ministry) => (
            <a
              key={ministry.id}
              href={`#${ministry.id}`}
              className="max-w-full rounded-full border border-white/20 px-4 py-2 text-center text-sm text-ivory-50/85 transition-colors duration-150 hover:border-gold-400 hover:text-gold-300"
            >
              {ministry.short}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {MINISTRIES.map((ministry, index) => {
          const image = IMG[ministry.image]
          const isLast = index === MINISTRIES.length - 1
          return (
            <section
              key={ministry.id}
              id={ministry.id}
              className={`grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-20 ${
                isLast ? '' : 'border-b border-line'
              }`}
            >
              <Reveal className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-serif text-4xl leading-[1.08] font-semibold text-navy-900 sm:text-5xl">
                  {ministry.title}
                </h2>
                <p className="mt-5 text-[17px] leading-relaxed text-muted">{ministry.text}</p>
                <ul className="mt-7 space-y-3">
                  {ministry.points.map((point) => (
                    <li key={point} className="flex gap-4 text-[15px] text-ink">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-gold-500" />
                      {point}
                    </li>
                  ))}
                </ul>
                {ministry.id === 'training' && (
                  <div className="mt-9 max-w-md">
                    <RehearsalCard />
                  </div>
                )}
              </Reveal>
            </section>
          )
        })}
      </div>

      <section className="bg-navy-900 text-ivory-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20">
          <h2 className="max-w-xl font-serif text-4xl leading-tight font-semibold sm:text-5xl">
            Share in this ministry with us.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button to="/membership">
              Become a Chorister <ArrowRight size={16} aria-hidden="true" />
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
