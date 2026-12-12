import { MessageCircle } from 'lucide-react'

import { useInquiryForm } from '../../hooks/useInquiryForm'
import { isEmail, isPhone, type ValidationResult } from '../../lib/validation'
import { whatsappHref } from '../../content/site'
import { Button } from '../ui/Button'
import { Field } from './Field'
import { FormPrivacyNote, FormStatusNotice } from './FormStatusNotice'
import { Honeypot } from './Honeypot'

type FormValues = {
  name: string
  email: string
  phone: string
  interest: string
  voice: string
  message: string
}

const initial: FormValues = { name: '', email: '', phone: '', interest: '', voice: '', message: '' }

const labels: Record<keyof FormValues, string> = {
  name: 'Full name',
  email: 'Email address',
  phone: 'Phone / WhatsApp',
  interest: 'Membership interest',
  voice: 'Voice part',
  message: 'Message',
}

function validate(values: FormValues): ValidationResult {
  return {
    name: values.name.trim() ? undefined : 'Please enter your full name.',
    email: !values.email.trim()
      ? 'Please enter your email address.'
      : isEmail(values.email)
        ? undefined
        : 'Please enter a valid email address.',
    phone: !values.phone.trim()
      ? 'Please enter a phone or WhatsApp number.'
      : isPhone(values.phone)
        ? undefined
        : 'That number looks too short.',
    interest: values.interest ? undefined : 'Please choose a membership type.',
  }
}

export function MembershipForm() {
  const form = useInquiryForm<FormValues>({
    initial,
    kind: 'membership',
    subject: 'Membership enquiry',
    labels,
    validate,
  })
  const whatsapp = whatsappHref('Hello SAFAC, I would like to know more about joining the choir.')
  const finished = form.status === 'sent' || form.status === 'email' || form.status === 'manual'

  return (
    <form
      noValidate
      onSubmit={form.submit}
      className="relative bg-ivory-50 p-6 sm:p-10"
      aria-labelledby="membership-form-title"
    >
      <Honeypot value={form.honeypot} onChange={form.setHoneypot} />
      <h3 id="membership-form-title" className="font-serif text-3xl font-semibold text-navy-900">
        Membership inquiry
      </h3>
      <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" required error={form.errors.name} className="sm:col-span-2">
          {(props) => (
            <input
              {...props}
              value={form.values.name}
              onChange={form.set('name')}
              autoComplete="name"
              maxLength={120}
            />
          )}
        </Field>
        <Field name="email" label="Email address" required error={form.errors.email}>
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

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-navy-900">
            Membership interest<span className="text-gold-700"> *</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-describedby="interest-hint">
            {[
              { value: 'regular', title: 'Regular membership', detail: 'I would like to sing with the choir' },
              { value: 'alumni', title: 'Alumni membership', detail: 'I am a former SAFAC chorister' },
            ].map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer gap-3 rounded-sm border p-4 transition-colors duration-150 ${
                  form.values.interest === option.value
                    ? 'border-navy-900 bg-navy-100/50'
                    : form.errors.interest
                      ? 'border-red-700'
                      : 'border-line hover:border-navy-900/30'
                }`}
              >
                <input
                  id={option.value === 'regular' ? 'field-interest' : undefined}
                  type="radio"
                  name="interest"
                  value={option.value}
                  checked={form.values.interest === option.value}
                  onChange={form.set('interest')}
                  className="mt-1 accent-navy-900"
                  required
                />
                <span>
                  <span className="block text-sm font-medium text-navy-900">{option.title}</span>
                  <span className="block text-xs text-muted">{option.detail}</span>
                </span>
              </label>
            ))}
          </div>
          <p id="interest-hint" className="mt-1.5 text-xs text-muted">
            Not sure? Choose regular membership and the choir will help you find your place.
          </p>
          {form.errors.interest && <p className="mt-1.5 text-xs text-red-800">{form.errors.interest}</p>}
        </fieldset>

        <Field
          name="voice"
          label="Voice part"
          optional
          hint="Not sure? That is fine — we will help you find it."
          className="sm:col-span-2"
        >
          {(props) => (
            <select {...props} value={form.values.voice} onChange={form.set('voice')}>
              <option value="">I do not know yet</option>
              <option>Soprano</option>
              <option>Alto</option>
              <option>Tenor</option>
              <option>Bass</option>
            </select>
          )}
        </Field>

        <Field name="message" label="Short message" optional className="sm:col-span-2">
          {(props) => (
            <textarea
              {...props}
              rows={4}
              value={form.values.message}
              onChange={form.set('message')}
              maxLength={1200}
              placeholder="Tell us a little about yourself and your love of music."
            />
          )}
        </Field>
      </div>

      <div className="mt-8 space-y-5">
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
            {form.status === 'submitting' ? 'Sending…' : 'Send my inquiry'}
          </Button>
        )}
      </div>
      <FormPrivacyNote />
    </form>
  )
}
