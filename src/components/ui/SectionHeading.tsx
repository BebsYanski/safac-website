import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

type Tone = 'light' | 'dark'

export function SectionHeading({
  kicker,
  title,
  intro,
  align = 'left',
  tone = 'light',
  id,
}: {
  kicker?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: Tone
  id?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {kicker && <p className={cn('text-sm font-medium', dark ? 'text-gold-300' : 'text-gold-700')}>{kicker}</p>}
      <h2
        id={id}
        className={cn(
          'mt-3 font-serif text-4xl leading-[1.08] font-semibold sm:text-5xl',
          dark ? 'text-ivory-50' : 'text-navy-900',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn('mt-5 text-base leading-relaxed', dark ? 'text-ivory-50/75' : 'text-muted')}>{intro}</p>
      )}
    </div>
  )
}
