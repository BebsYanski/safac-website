/**
 * Single source of truth for site-wide configuration.
 *
 * Values that the choir has not supplied are deliberately `null`. The UI turns
 * them into visible placeholders rather than inventing contact details. Deploy
 * environments can supply real values through the VITE_* variables documented
 * in `.env.example` — no code change required.
 */

const env = import.meta.env

function envString(value: string | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

function envDigits(value: string | undefined): string | null {
  const digits = value?.replace(/\D/g, '')
  return digits ? digits : null
}

export type PageKey = 'home' | 'about' | 'ministry' | 'membership' | 'events' | 'music' | 'invite' | 'contact'

export const SITE = {
  name: 'St. Francis of Assisi Choir, Buea Town',
  short: 'SAFAC',
  parish: 'St. Anthony of Padua Parish',
  town: 'Buea Town, Cameroon',
  motto: ['Peace', 'Goodness', 'Fraternity'] as const,
  salutation: 'I will use my voice to praise the Lord',
  founded: null as string | null,
} as const

export const NAV: ReadonlyArray<{ key: PageKey; label: string; to: string }> = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'about', label: 'About Us', to: '/about' },
  { key: 'ministry', label: 'Our Ministry', to: '/ministry' },
  { key: 'membership', label: 'Membership', to: '/membership' },
  { key: 'events', label: 'Events & Gallery', to: '/events' },
  { key: 'music', label: 'Music', to: '/music' },
  { key: 'invite', label: 'Invite SAFAC', to: '/invite' },
  { key: 'contact', label: 'Contact', to: '/contact' },
]

export const YOUTUBE_HANDLE = '@SAFACBueatown'
export const TIKTOK_HANDLE = '@safac101'

export const YOUTUBE_PLAYLIST = {
  title: '10th Anniversary playlist',
  url: 'https://www.youtube.com/playlist?list=PLhgfGRQ99oNViniehkqmzb8rZQBCdTuxZ',
} as const

export const CONTACT = {
  email: envString(env.VITE_CONTACT_EMAIL),
  phone: envString(env.VITE_CONTACT_PHONE),
  whatsapp: envDigits(env.VITE_WHATSAPP_NUMBER),
  facebook: envString(env.VITE_FACEBOOK_URL),
  youtube: envString(env.VITE_YOUTUBE_URL) ?? `https://www.youtube.com/${YOUTUBE_HANDLE}`,
  instagram: envString(env.VITE_INSTAGRAM_URL),
  tiktok: envString(env.VITE_TIKTOK_URL) ?? `https://www.tiktok.com/${TIKTOK_HANDLE}`,
  mapsEmbed: envString(env.VITE_MAPS_EMBED_URL),
} as const

export const SOCIALS = [
  { label: 'Facebook', href: CONTACT.facebook },
  { label: 'YouTube', href: CONTACT.youtube, handle: YOUTUBE_HANDLE },
  { label: 'Instagram', href: CONTACT.instagram },
  { label: 'TikTok', href: CONTACT.tiktok, handle: TIKTOK_HANDLE },
] as const

/** JSON POST target for all inquiry forms. `null` means no backend is connected. */
export const FORM_ENDPOINT = envString(env.VITE_FORM_ENDPOINT)

export const BASE_PATH = import.meta.env.BASE_URL

/** Resolve a path inside `public/` against the configured Vite base URL. */
export function assetUrl(path: string): string {
  return `${BASE_PATH}${path.replace(/^\/+/, '')}`
}

export const SITE_URL = (
  envString(env.VITE_SITE_URL) ??
  (typeof window !== 'undefined'
    ? `${window.location.origin}${BASE_PATH.replace(/\/$/, '')}`
    : 'https://bebsyanski.github.io/safac-website')
).replace(/\/$/, '')

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export const DOCUMENTS = {
  constitution: `${BASE_PATH}documents/safac-constitution.pdf`,
} as const

/** Rehearsals as documented in the Constitution, Article XXI. */
export const REHEARSALS = [
  { day: 'Mondays', time: '3:00 PM' },
  { day: 'Saturdays', time: '4:00 PM' },
] as const

/** Fees and contributions from the Constitution, Articles IV and XIX. */
export const FEES = {
  registration: '500 FCFA',
  annualRenewal: '300 FCFA',
  monthlyDues: '100 FCFA',
  alumniRegistration: '5,000 FCFA',
  invitationRange: '35,000 – 50,000 FCFA',
} as const

export function whatsappHref(text?: string): string | null {
  if (!CONTACT.whatsapp) return null
  const query = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${CONTACT.whatsapp}${query}`
}

export function mailtoHref(subject: string, body: string): string | null {
  if (!CONTACT.email) return null
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function hasDirectContact(): boolean {
  return Boolean(CONTACT.email || CONTACT.phone || CONTACT.whatsapp)
}
