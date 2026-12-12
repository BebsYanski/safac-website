import { SITE } from '../../content/site'

type Props = {
  size?: number
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * The official emblem, once supplied through VITE_LOGO_URL, or a clearly
 * labelled placeholder roundel. The placeholder is not a redesign of the logo.
 */
export function Emblem({ size = 44, tone = 'light', className }: Props) {
  const logo = import.meta.env.VITE_LOGO_URL?.trim()

  if (logo) {
    return (
      <img
        src={logo}
        alt={`${SITE.name} emblem`}
        width={size}
        height={size}
        className={`shrink-0 object-contain ${className ?? ''}`}
        style={{ width: size, height: size }}
      />
    )
  }

  const light = tone === 'light'

  return (
    <span
      role="img"
      aria-label="SAFAC emblem placeholder — the official emblem has not been supplied"
      title="Official SAFAC emblem to be added"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border ${
        light ? 'border-gold-400 text-gold-300' : 'border-gold-500 text-navy-900'
      } ${className ?? ''}`}
      style={{ width: size, height: size }}
    >
      <span
        className={`absolute inset-[3px] rounded-full border border-dashed ${
          light ? 'border-gold-400/50' : 'border-gold-500/60'
        }`}
      />
      <span className="font-serif font-semibold tracking-wide" style={{ fontSize: Math.max(9, size * 0.24) }}>
        SAFAC
      </span>
    </span>
  )
}
