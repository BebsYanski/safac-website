import { Facebook, Instagram, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

import { CONTACT, DOCUMENTS, NAV, SITE, TIKTOK_HANDLE, YOUTUBE_HANDLE } from '../../content/site'
import { Emblem } from '../ui/Emblem'
import { Placeholder } from '../ui/Placeholder'
import { TikTokIcon } from '../ui/SocialIcons'

const socialConfig = [
  { label: 'Facebook', href: CONTACT.facebook, Icon: Facebook },
  { label: 'YouTube', href: CONTACT.youtube, Icon: Youtube, handle: YOUTUBE_HANDLE },
  { label: 'Instagram', href: CONTACT.instagram, Icon: Instagram },
  { label: 'TikTok', href: CONTACT.tiktok, Icon: TikTokIcon, handle: TIKTOK_HANDLE },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-ivory-50">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <Link to="/" className="flex w-fit items-center gap-3">
              <Emblem size={56} />
              <span>
                <span className="block font-serif text-2xl font-semibold tracking-[0.06em]">SAFAC</span>
                <span className="block text-xs text-ivory-50/60">{SITE.name}</span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-ivory-50/70">
              A Catholic music ministry of {SITE.parish}, {SITE.town}, using the gift of our voices to praise God,
              enrich the liturgy and serve one another.
            </p>
            <p className="mt-6 font-serif text-lg italic text-gold-300">Peace. Goodness. Fraternity.</p>
          </div>

          <nav aria-label="Explore the site">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link to={item.to} className="text-ivory-50/75 transition-colors duration-150 hover:text-gold-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Get involved">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">Get involved</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link to="/membership" className="text-ivory-50/75 hover:text-gold-300">
                  Become a chorister
                </Link>
              </li>
              <li>
                <Link to="/membership#alumni" className="text-ivory-50/75 hover:text-gold-300">
                  Alumni membership
                </Link>
              </li>
              <li>
                <Link to="/invite" className="text-ivory-50/75 hover:text-gold-300">
                  Invite SAFAC
                </Link>
              </li>
              <li>
                <a
                  href={DOCUMENTS.constitution}
                  download="safac-constitution.pdf"
                  className="text-ivory-50/75 hover:text-gold-300"
                >
                  Constitution (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase">Contact</h2>
            <address className="mt-5 space-y-2.5 text-sm not-italic text-ivory-50/75">
              <p>
                {SITE.parish}
                <br />
                {SITE.town}
              </p>
              <p>{CONTACT.phone ?? <Placeholder dark>Phone to be added</Placeholder>}</p>
              <p>{CONTACT.email ?? <Placeholder dark>Email to be added</Placeholder>}</p>
            </address>
            <div className="mt-5 flex gap-2">
              {socialConfig.map(({ label, href, Icon, handle }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${label}${handle ? ` ${handle}` : ''} (opens in a new tab)`}
                    title={handle ? `${label} ${handle}` : label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ivory-50/80 hover:border-gold-400 hover:text-gold-300"
                  >
                    <Icon size={16} />
                  </a>
                ) : (
                  <span
                    key={label}
                    title={`${label} page not supplied yet`}
                    aria-label={`${label} — link to be added`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-white/20 text-ivory-50/35"
                  >
                    <Icon size={16} />
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-ivory-50/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-gold-300">
              Privacy
            </Link>
            <a href={DOCUMENTS.constitution} download="safac-constitution.pdf" className="hover:text-gold-300">
              Constitution
            </a>
            <a href="#main" className="hover:text-gold-300">
              Back to top
            </a>
          </div>
        </div>
        <p className="mt-6 font-serif text-sm italic text-ivory-50/70">“{SITE.salutation}.”</p>
      </div>
    </footer>
  )
}
