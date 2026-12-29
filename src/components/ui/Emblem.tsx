import safacEmblem from '../../assets/images/safac-emblem.webp'
import { SITE } from '../../content/site'

type Props = {
  size?: number
  className?: string
}

/**
 * The official SAFAC emblem supplied by the choir. VITE_LOGO_URL can override
 * it with another hosted version without changing the bundled default.
 */
export function Emblem({ size = 44, className }: Props) {
  const logo = import.meta.env.VITE_LOGO_URL?.trim() || safacEmblem

  return (
    <img
      src={logo}
      alt={`${SITE.name} emblem`}
      width={size}
      height={Math.round(size * 0.833)}
      className={`shrink-0 object-contain ${className ?? ''}`}
      style={{ width: size, height: 'auto' }}
    />
  )
}
