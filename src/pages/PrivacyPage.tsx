import { Link } from 'react-router-dom'

import { CONTACT, FORM_ENDPOINT, SITE } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Notice',
    description:
      'How the SAFAC website handles the information you share through its forms, and what is stored in your browser.',
    path: '/privacy',
  })

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
      <p className="text-sm font-medium text-gold-700">Privacy</p>
      <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-semibold text-navy-900 sm:text-5xl">
        A short, plain notice.
      </h1>
      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-muted">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">Who we are</h2>
          <p className="mt-2">
            This website is published for {SITE.name}, a Catholic music ministry of {SITE.parish}, {SITE.town}.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">What the forms collect</h2>
          <p className="mt-2">
            The membership, invitation and contact forms ask only for the details needed to respond: your name, email
            address, phone or WhatsApp number, and the information you choose to include about your enquiry.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">How a message travels</h2>
          {FORM_ENDPOINT ? (
            <p className="mt-2">
              When you submit a form, its contents are sent to the choir’s configured form-delivery service so that a
              member can respond. The site only reports success when that service confirms receipt.
            </p>
          ) : CONTACT.email ? (
            <p className="mt-2">
              No online form service is connected. Submitting a form prepares an email in your own email application;
              nothing is sent until you press send there.
            </p>
          ) : (
            <p className="mt-2">
              No form-delivery service or choir email address is connected yet. Submitting a form stores the message in
              this browser only and offers it for copying. It is not transmitted to the choir. Once a delivery channel
              is configured, this notice will describe that channel.
            </p>
          )}
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">Storage and cookies</h2>
          <p className="mt-2">
            The website sets no advertising or analytics cookies. If the local fallback is used, a copy of your enquiry
            is kept in this browser’s local storage (up to 25 recent entries) so you can copy it. You can remove it by
            clearing site data in your browser.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">Third parties</h2>
          <p className="mt-2">
            Fonts and images are served from this website itself, not from third-party font or image networks. The
            contact page can link to Google Maps and social platforms; those services have their own privacy policies.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy-900">Your choices</h2>
          <p className="mt-2">
            You can ask the choir to correct or delete information you have shared. Use the{' '}
            <Link to="/contact" className="text-link">
              contact page
            </Link>{' '}
            to make a request.
          </p>
        </div>

        <p className="border-t border-line pt-6 text-xs text-muted">
          This notice describes the current implementation of the website. It is reviewed whenever the form-delivery
          arrangement changes.
        </p>
      </div>
    </section>
  )
}
