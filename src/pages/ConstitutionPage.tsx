import { ArrowLeft, ChevronDown, Download, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { CONSTITUTION_ARTICLES, CONSTITUTION_KEY_FACTS } from '../content/constitution'
import { IMG } from '../content/images'
import { DOCUMENTS } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function ConstitutionPage() {
  useDocumentMeta({
    title: 'Constitution',
    description:
      'A plain-language index of the SAFAC Constitution: name, motto, aims, membership, governance, meetings, finances and choir practice, with the authoritative PDF.',
    path: '/constitution',
  })

  return (
    <>
      <PageHero
        label="Our Constitution"
        title={
          <>
            The order that <span className="text-gold-300 italic">makes room for harmony.</span>
          </>
        }
        intro="The SAFAC Constitution sets out who we are, how we are governed, how members join and how we care for one another. This page is a guide to its articles; the PDF is the authoritative text."
        image={IMG.candles}
        priority
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading kicker="At a glance" title="Key facts." />
            <dl className="mt-8 grid gap-px bg-line sm:grid-cols-2">
              {CONSTITUTION_KEY_FACTS.map((fact) => (
                <div key={fact.label} className="bg-ivory-50 p-5">
                  <dt className="text-xs tracking-wide text-muted uppercase">{fact.label}</dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-navy-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col justify-center bg-navy-900 p-8 text-ivory-50 sm:p-10">
            <p className="text-sm text-gold-300">The authoritative document</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">Read the full Constitution</h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-50/75">
              Download the complete St. Francis of Assisi Choir Constitution as adopted by the choir.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={DOCUMENTS.constitution} download>
                <Download size={16} aria-hidden="true" /> Download PDF
              </Button>
              <Button variant="outline-light" href={DOCUMENTS.constitution}>
                Open in browser <ExternalLink size={14} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <SectionHeading
            kicker="Article by article"
            title="What the Constitution covers."
            intro="A plain-language summary for quick reference. Where precision matters, consult the PDF."
          />
          <div className="mt-10 border-b border-line">
            {CONSTITUTION_ARTICLES.map((article) => (
              <details key={article.number} className="group border-t border-line">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-baseline gap-4">
                    <span className="w-8 shrink-0 font-serif text-sm text-gold-700 italic">{article.number}</span>
                    <span className="font-serif text-xl font-semibold text-navy-900">{article.title}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-gold-700 transition-transform duration-150 group-open:rotate-180"
                  />
                </summary>
                <div className="pb-6 pl-12">
                  <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{article.summary}</p>
                  {article.points && (
                    <ul className="mt-3 max-w-3xl space-y-2">
                      {article.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-gold-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">
            This summary is provided to help visitors understand the choir’s life. It does not amend or replace the
            Constitution, which is reviewed every two years under Article XXII.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm text-navy-900 underline decoration-gold-500 underline-offset-4"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to About
          </Link>
          <Button variant="navy" to="/membership">
            Explore membership
          </Button>
        </div>
      </section>
    </>
  )
}
