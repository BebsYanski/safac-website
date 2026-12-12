import type { ReactNode } from 'react'

import type { SiteImage } from '../../content/images'

/** Inner-page hero: a photograph under a navy veil, with the page's own title. */
export function PageHero({
  label,
  title,
  intro,
  image,
  children,
  priority = false,
}: {
  label: string
  title: ReactNode
  intro?: ReactNode
  image: SiteImage
  children?: ReactNode
  priority?: boolean
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <img
        src={image.src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950/85 via-navy-950/60 to-navy-950/40" />
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 md:pt-28 md:pb-24">
        <p className="text-sm font-medium text-gold-300">{label}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[2.6rem] leading-[1.05] font-semibold text-ivory-50 sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-50/80 sm:text-lg">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
