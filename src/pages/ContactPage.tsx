import { ExternalLink, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react'
import type { ReactNode } from 'react'

import { ContactForm } from '../components/forms/ContactForm'
import { Button } from '../components/ui/Button'
import { Notice } from '../components/ui/Notice'
import { Placeholder } from '../components/ui/Placeholder'
import { RehearsalNote } from '../components/ui/RehearsalNote'
import { SectionHeading } from '../components/ui/SectionHeading'
import { CONTACT, FORM_ENDPOINT, SITE, TIKTOK_HANDLE, YOUTUBE_HANDLE, whatsappHref } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { TikTokIcon } from '../components/ui/SocialIcons'

const MAPS_SEARCH = 'https://www.google.com/maps/search/?api=1&query=St.+Anthony+of+Padua+Parish+Buea+Town+Cameroon'

const socialLinks = [
  { label: 'Facebook', href: CONTACT.facebook, Icon: Facebook },
  { label: 'YouTube', href: CONTACT.youtube, Icon: Youtube, handle: YOUTUBE_HANDLE },
  { label: 'Instagram', href: CONTACT.instagram, Icon: Instagram },
  { label: 'TikTok', href: CONTACT.tiktok, Icon: TikTokIcon, handle: TIKTOK_HANDLE },
]

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.5rem_1fr] gap-4 py-4">
      <span className="mt-0.5 text-gold-700">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <div className="mt-1 text-navy-900">{children}</div>
      </div>
    </li>
  )
}

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Contact the St. Francis of Assisi Choir (SAFAC) in Buea Town about membership, invitations or general questions.',
    path: '/contact',
  })

  const whatsapp = whatsappHref('Hello SAFAC!')
  const noChannel = !FORM_ENDPOINT && !CONTACT.email && !CONTACT.phone && !CONTACT.whatsapp

  return (
    <>
      <section className="bg-navy-950 text-ivory-50">
        <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 md:pt-24">
          <p className="text-sm text-gold-300">Contact</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] font-semibold sm:text-6xl md:text-7xl">
            We would love to <span className="text-gold-300 italic">hear from you.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-50/75 sm:text-lg">
            {noChannel
              ? 'Questions about the choir, membership or an invitation? Write below. Direct contact channels are still being finalised, so a message may be saved on this device until one is connected.'
              : 'Questions about the choir, membership or an invitation — reach out and a member of SAFAC will respond.'}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <div className="bg-navy-900 p-7 text-ivory-50 sm:p-9">
            <p className="flex items-center gap-2 text-sm text-gold-300">
              <MessageCircle size={16} aria-hidden="true" /> Quickest reply
            </p>
            <p className="mt-3 font-serif text-3xl font-semibold">Chat with us on WhatsApp</p>
            {whatsapp ? (
              <Button href={whatsapp} className="mt-6">
                <MessageCircle size={16} aria-hidden="true" /> Open WhatsApp
              </Button>
            ) : (
              <div className="mt-6 rounded-sm border border-dashed border-gold-400/60 p-4 text-sm text-ivory-50/75">
                The choir’s WhatsApp number has not been added yet. Once supplied, this button will open a chat
                directly.
              </div>
            )}
          </div>

          <address className="mt-10 not-italic">
            <h2 className="font-serif text-3xl font-semibold text-navy-900">St. Francis of Assisi Choir (SAFAC)</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line text-[15px]">
              <Row icon={<MapPin size={17} aria-hidden="true" />} label="Where to find us">
                {SITE.parish}
                <br />
                {SITE.town}
              </Row>
              <Row icon={<Phone size={17} aria-hidden="true" />} label="Phone">
                {CONTACT.phone ? (
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-link">
                    {CONTACT.phone}
                  </a>
                ) : (
                  <Placeholder>To be added</Placeholder>
                )}
              </Row>
              <Row icon={<Mail size={17} aria-hidden="true" />} label="Email">
                {CONTACT.email ? (
                  <a href={`mailto:${CONTACT.email}`} className="text-link">
                    {CONTACT.email}
                  </a>
                ) : (
                  <Placeholder>To be added</Placeholder>
                )}
              </Row>
              <Row icon={<Facebook size={17} aria-hidden="true" />} label="Social media">
                <span className="flex flex-wrap gap-2">
                  {socialLinks.map(({ label, href, Icon, handle }) =>
                    href ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-link inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5"
                      >
                        <Icon size={14} aria-hidden="true" /> {label}
                        {handle ? <span className="text-muted"> {handle}</span> : null}
                      </a>
                    ) : (
                      <Placeholder key={label}>{label} — to be added</Placeholder>
                    ),
                  )}
                </span>
              </Row>
            </ul>
          </address>

          <div className="mt-10">
            <p className="mb-3 text-sm font-medium text-navy-900">Rehearsals</p>
            <RehearsalNote />
          </div>
        </div>

        <div>
          <SectionHeading kicker="Send a message" title="Write to the choir." />
          {noChannel && (
            <Notice tone="info" title="Direct contact channels are being finalised." className="mt-6">
              You can still prepare a message below. Until a delivery channel is connected, it is saved in this browser
              and can be copied, so nothing is lost.
            </Notice>
          )}
          <ContactForm />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28">
        {CONTACT.mapsEmbed ? (
          <iframe
            title={`Map to ${SITE.parish}`}
            src={CONTACT.mapsEmbed}
            className="aspect-[16/7] w-full rounded-sm border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-line bg-ivory-100 p-6 sm:p-10 md:flex-row md:items-center">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-gold-700" size={22} aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-navy-900">
                  {SITE.parish}, {SITE.town}
                </p>
                <p className="mt-1 text-sm text-muted">
                  An embedded map will appear here once the choir confirms the parish’s exact map location.
                </p>
              </div>
            </div>
            <Button variant="outline-dark" href={MAPS_SEARCH}>
              Search on Google Maps <ExternalLink size={14} aria-hidden="true" />
            </Button>
          </div>
        )}
      </section>

      <section className="bg-navy-950 py-16 text-center">
        <p className="mx-auto max-w-3xl px-5 font-serif text-3xl tracking-[0.06em] text-ivory-50 uppercase sm:text-4xl">
          I will use my voice <span className="text-gold-300">to praise the Lord.</span>
        </p>
      </section>
    </>
  )
}
