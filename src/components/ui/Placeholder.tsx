import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

/** Small marker for information the choir has not supplied yet. */
export function Placeholder({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border border-dashed px-1.5 py-0.5 text-[0.85em]',
        dark ? 'border-white/25 text-ivory-50/55' : 'border-gold-500/60 bg-gold-300/15 text-gold-700',
      )}
    >
      {children}
    </span>
  )
}
