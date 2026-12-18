import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '../../lib/cn'

type Variant = 'gold' | 'navy' | 'outline-light' | 'outline-dark' | 'link'

type CommonProps = {
  variant?: Variant
  className?: string
  children: ReactNode
  'aria-label'?: string
}

type ButtonProps = CommonProps & {
  to?: string
  href?: string
  download?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

const base =
  'inline-flex max-w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-150 ease-[var(--ease-out-soft)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  gold: 'bg-gold-500 text-navy-950 hover:bg-gold-400',
  navy: 'bg-navy-900 text-ivory-50 hover:bg-navy-800',
  'outline-light': 'border border-ivory-50/40 text-ivory-50 hover:border-gold-400 hover:text-gold-300',
  'outline-dark': 'border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-ivory-50',
  link: 'rounded-none px-0 py-1 text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-[6px] hover:text-gold-700',
}

/**
 * One call-to-action primitive for router links, anchors, downloads and
 * buttons. External links automatically open in a new tab; in-page anchors do
 * not.
 */
export function Button({
  variant = 'gold',
  to,
  href,
  download,
  onClick,
  type = 'button',
  disabled,
  className,
  children,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], className)

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(download ? { download: '' } : {})}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
