import { useInquiryForm } from '../../hooks/useInquiryForm'
import { isEmail, minLength, type ValidationResult } from '../../lib/validation'
import { Button } from '../ui/Button'
import { Field } from './Field'
import { FormPrivacyNote, FormStatusNotice } from './FormStatusNotice'
import { Honeypot } from './Honeypot'

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
}

const initial: FormValues = { name: '', email: '', subject: '', message: '' }

const labels: Record<keyof FormValues, string> = {
  name: 'Your name',
  email: 'Email',
  subject: 'Subject',
  message: 'Message',
}

function validate(values: FormValues): ValidationResult {
  return {
    name: values.name.trim() ? undefined : 'Please enter your name.',
    email: !values.email.trim()
      ? 'Please enter your email address.'
      : isEmail(values.email)
        ? undefined
        : 'Please enter a valid email address.',
    message: minLength(values.message, 10, 'Please write a short message (at least 10 characters).'),
  }
}

export function ContactForm() {
  const form = useInquiryForm<FormValues>({
    initial,
    kind: 'contact',
    subject: 'Website contact message',
    labels,
    validate,
  })
  const finished = form.status === 'sent' || form.status === 'email' || form.status === 'manual'

  return (
    <form noValidate onSubmit={form.submit} className="relative mt-8" aria-label="Contact form">
      <Honeypot value={form.honeypot} onChange={form.setHoneypot} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Your name" required error={form.errors.name}>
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
        <Field name="subject" label="Subject" optional className="sm:col-span-2">
          {(props) => (
            <select {...props} value={form.values.subject} onChange={form.set('subject')}>
              <option value="">General question</option>
              <option>Membership</option>
              <option>Invitation to sing</option>
              <option>Alumni</option>
              <option>Something else</option>
            </select>
          )}
        </Field>
        <Field name="message" label="Message" required error={form.errors.message} className="sm:col-span-2">
          {(props) => (
            <textarea {...props} rows={6} value={form.values.message} onChange={form.set('message')} maxLength={2000} />
          )}
        </Field>
      </div>
      <div className="mt-7 space-y-5">
        <FormStatusNotice status={form.status} outcome={form.outcome} onReset={form.reset} />
        {!finished && (
          <Button type="submit" variant="navy" disabled={form.status === 'submitting'} className="w-full sm:w-auto">
            {form.status === 'submitting' ? 'Sending…' : 'Send message'}
          </Button>
        )}
      </div>
      <FormPrivacyNote />
    </form>
  )
}
