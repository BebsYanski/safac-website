import candles from '../assets/images/candles.webp'
import celebration from '../assets/images/celebration.webp'
import fellowship from '../assets/images/fellowship.webp'
import hero from '../assets/images/hero.webp'
import outreach from '../assets/images/outreach.webp'
import performance from '../assets/images/performance.webp'
import rehearsal from '../assets/images/rehearsal.webp'
import retreat from '../assets/images/retreat.webp'
import welcome from '../assets/images/welcome.webp'

/**
 * Illustrative, AI-generated imagery supplied with the Magic Patterns design.
 * None of these photographs depict SAFAC members or SAFAC events. Every surface
 * that shows them must keep the "illustrative imagery" disclosure visible.
 */
export type SiteImage = {
  src: string
  alt: string
  illustrative: true
}

export const IMG = {
  hero: {
    src: hero,
    alt: 'Illustration of a robed choir singing during Mass',
    illustrative: true,
  },
  welcome: {
    src: welcome,
    alt: 'Illustration of choristers singing from hymn books',
    illustrative: true,
  },
  rehearsal: {
    src: rehearsal,
    alt: 'Illustration of a choir rehearsing together',
    illustrative: true,
  },
  candles: {
    src: candles,
    alt: 'Illustration of candles burning in a church',
    illustrative: true,
  },
  outreach: {
    src: outreach,
    alt: 'Illustration of community outreach and charitable service',
    illustrative: true,
  },
  retreat: {
    src: retreat,
    alt: 'Illustration of a quiet moment of prayer before an altar',
    illustrative: true,
  },
  fellowship: {
    src: fellowship,
    alt: 'Illustration of choir members sharing a meal',
    illustrative: true,
  },
  celebration: {
    src: celebration,
    alt: 'Illustration of a thanksgiving Mass in a decorated church',
    illustrative: true,
  },
  performance: {
    src: performance,
    alt: 'Illustration of a choir performing sacred music',
    illustrative: true,
  },
} satisfies Record<string, SiteImage>

export type ImageKey = keyof typeof IMG
