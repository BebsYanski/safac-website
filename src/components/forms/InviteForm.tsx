import { MessageCircle } from 'lucide-react'

import { OCCASIONS } from '../../content/invite'
import { whatsappHref } from '../../content/site'
import { useInquiryForm } from '../../hooks/useInquiryForm'
import { isEmail, isPhone, isTodayOrLater, todayISO, type ValidationResult } from '../../lib/validation'
import { Button } from '../ui/Button'
import { Field } from './Field'
import { FormPrivacyNote, FormStatusNotice } from './FormStatusNotice'
import { Honeypot } from './Honeypot'

type FormValues = {
  organiser: string
  organisation: string
  phone: string
  email: string
  occasion: string
  date: string
  location: string
  details: string
}

const initial: FormValues = {
  organiser: '',
  organisation: '',
  phone: '',
  email: '',
  occasion: '',
  date: '',
  location: '',
  details: '',
}

const labels: Record<keyof FormValues, string> = {
  organiser: 'Name of organiser',
  organisation: 'Organisation',
  phone: 'Phone / WhatsApp',
  email: 'Email',
  occasion: 'Type of occasion',
  date: 'Proposed event date',
  location: 'Event location',
  details: 'Additional details',
}

function validate(values: FormValues): ValidationResult {
  return {
    organiser: values.organiser.trim() ? undefined : 'Please enter the organiser’s name.',
    phone: !values.phone.trim()
      ? 'Please enter a phone or WhatsApp number.'
      : isPhone(values.phone)
        ? undefined
        : 'That number looks too short.',
    email: !values.email.trim()
      ? 'Please enter an email address.'
      : isEmail(values.email)
        ? undefined
        : 'Please enter a valid email address.',
    occasion: values.occasion ? undefined : 'Please choose the type of occasion.',
    date: !values.date
      ? 'Please give a proposed date.'
      : isTodayOrLater(values.date)
        ? undefined
        : 'Choose today or a later date.',
    location: values.location.trim() ? undefined : 'Please tell us where the event will take place.',
  }
}

export function InviteForm() {
  const form = useInquiryForm<FormValues>({
    initial,
    kind: 'invitation',
    subject: 'Invitation to sing',
    labels,
    validate,
  })
  const today = todayISO()
  const whatsapp = whatsappHref('Hello SAFAC, I would like to invite the choir to an event.')
  const finished = form.status === 'sent' || form.status === 'email' || form.status === 'manual'

  return (
    <form
      noValidate
      onSubmit={form.submit}
      className="relative border border-line bg-white p-6 sm:p-10"
      aria-labelledby="invite-form-title"
    >
      <Honeypot value={form.honeypot} onChange={form.setHoneypot} />
      <h3 id="invite-form-title" className="sr-only">
        Invitation form
      </h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="organiser" label="Name of organiser" required error={form.errors.organiser}>
          {(props) => (
            <input
              {...props}
              value={form.values.organiser}
              onChange={form.set('organiser')}
              autoComplete="name"
              maxLength={120}
            />
          )}
        </Field>
        <Field name="organisation" label="Organisation" optional>
          {(props) => (
            <input
              {...props}
              value={form.values.organisation}
              onChange={form.set('organisation')}
              autoComplete="organization"
              maxLength={160}
            />
          )}
        </Field>
        <Field name="phone" label="Phone / WhatsApp" required error={form.errors.phone}>
          {(props) => (
            <input
              {...props}
              type="tel"
              value={form.values.phone}
              onChange={form.set('phone')}
              autoComplete="tel"
              placeholder="+237"
              maxLength={30}
            />
          )}
        </Field>
        <Field name="email" label="Email" required error={form.errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              value={form.values.email}
              onChange={form.set('email')}
              autoComplete="email"
              maxLength={160}
            />
          )}
        </Field>
        <Field name="occasion" label="Type of occasion" required error={form.errors.occasion}>
          {(props) => (
            <select {...props} value={form.values.occasion} onChange={form.set('occasion')}>
              <option value="">Select an occasion</option>
              {OCCASIONS.map((occasion) => (
                <option key={occasion.title}>{occasion.title}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="date" label="Proposed event date" required error={form.errors.date}>
          {(props) => <input {...props} type="date" min={today} value={form.values.date} onChange={form.set('date')} />}
        </Field>
        <Field name="location" label="Event location" required error={form.errors.location} className="sm:col-span-2">
          {(props) => (
            <input
              {...props}
              value={form.values.location}
              onChange={form.set('location')}
              placeholder="Church, venue or town"
              maxLength={200}
            />
          )}
        </Field>
        <Field name="details" label="Additional details" optional className="sm:col-span-2">
          {(props) => (
            <textarea
              {...props}
              rows={4}
              value={form.values.details}
              onChange={form.set('details')}
              maxLength={1500}
              placeholder="Time, programme, expected guests, music requests…"
            />
          )}
        </Field>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        All invitations are subject to the choir’s availability and approval. Submitting this form does not confirm a
        booking.
      </p>

      <div className="mt-6 space-y-5">
        <FormStatusNotice
          status={form.status}
          outcome={form.outcome}
          onReset={form.reset}
          fallback={
            whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-medium text-navy-900"
              >
                <MessageCircle size={15} aria-hidden="true" /> Message us on WhatsApp
              </a>
            ) : undefined
          }
        />
        {!finished && (
          <Button type="submit" variant="navy" disabled={form.status === 'submitting'} className="w-full sm:w-auto">
            {form.status === 'submitting' ? 'Sending…' : 'Submit invitation'}
          </Button>
        )}
      </div>
      <FormPrivacyNote />
    </form>
  )
}
