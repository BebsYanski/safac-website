import { useState } from 'react'

import type { InquiryKind, SubmitOutcome } from '../lib/submitInquiry'
import { createReference, serializeInquiry, submitInquiry } from '../lib/submitInquiry'
import { firstErrorField, hasErrors, type ValidationResult } from '../lib/validation'

export type FormStatus = 'idle' | 'submitting' | 'sent' | 'email' | 'manual' | 'error'

type Options<T extends Record<string, string>> = {
  initial: T
  kind: InquiryKind
  subject: string
  labels: Record<keyof T, string>
  validate: (values: T) => ValidationResult
}

/**
 * Shared inquiry-form behaviour. Validation runs before any network call, and
 * the resulting status reflects exactly what happened:
 *   sent     → a backend returned 2xx
 *   email    → a mailto draft is ready; the visitor must send it
 *   manual   → saved on this device only; no delivery channel is configured
 */
export function useInquiryForm<T extends Record<string, string>>({
  initial,
  kind,
  subject,
  labels,
  validate,
}: Options<T>) {
  const [values, setValues] = useState<T>(initial)
  const [errors, setErrors] = useState<ValidationResult>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(null)
  const [honeypot, setHoneypot] = useState('')

  const set =
    (name: keyof T) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = event.target
      setValues((current) => ({ ...current, [name]: value }))
      setErrors((current) => (current[name as string] ? { ...current, [name as string]: undefined } : current))
    }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Bots fill hidden fields. Fail quietly without claiming delivery.
    if (honeypot) {
      setStatus('sent')
      return
    }

    const found = validate(values)
    setErrors(found)
    if (hasErrors(found)) {
      const first = firstErrorField(found)
      if (first) document.getElementById(`field-${first}`)?.focus()
      return
    }

    setStatus('submitting')
    const fields = (Object.keys(values) as Array<keyof T>).map((key) => ({
      label: labels[key] ?? String(key),
      value: String(values[key] ?? ''),
    }))

    try {
      const result = await submitInquiry({ kind, subject, fields })
      setOutcome(result)
      setStatus(result.type)
    } catch {
      const reference = createReference()
      setOutcome({
        type: 'error',
        message: 'Something went wrong while preparing your message. Please try again.',
        text: serializeInquiry({ kind, subject, fields }, reference),
      })
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setStatus('idle')
    setOutcome(null)
    setHoneypot('')
  }

  return { values, errors, status, outcome, set, submit, reset, honeypot, setHoneypot }
}
