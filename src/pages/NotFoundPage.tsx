import { ArrowRight } from 'lucide-react'

import { Button } from '../components/ui/Button'
import { Emblem } from '../components/ui/Emblem'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page not found',
    description: 'The page you were looking for could not be found.',
    path: '/404',
    noindex: true,
  })

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <Emblem size={72} tone="dark" />
      <p className="mt-8 text-sm font-medium tracking-[0.2em] text-gold-700 uppercase">404</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold text-navy-900 sm:text-6xl">
        This page is not in the programme.
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
        The link may be old, or the page may have moved. Return home, or explore the choir’s ministry.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button to="/">
          Back to the home page <ArrowRight size={16} aria-hidden="true" />
        </Button>
        <Button variant="outline-dark" to="/ministry">
          Explore our ministry
        </Button>
      </div>
    </section>
  )
}
