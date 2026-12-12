import { CONTACT, FORM_ENDPOINT, SITE } from '../content/site'

export type InquiryKind = 'membership' | 'invitation' | 'contact'

export type InquiryField = {
  label: string
  value: string
}

export type InquirySubmission = {
  kind: InquiryKind
  subject: string
  fields: InquiryField[]
}

export type SubmitOutcome =
  | { type: 'sent'; message: string; text: string }
  | { type: 'email'; message: string; text: string; mailto: string }
  | { type: 'manual'; message: string; text: string; reference: string; persisted: boolean }
  | { type: 'error'; message: string; text: string }

const STORAGE_KEY = 'safac:inquiries'
const MAX_STORED = 25
const TIMEOUT_MS = 15_000

export function serializeInquiry(submission: InquirySubmission, reference: string): string {
  const lines = [
    `SAFAC website enquiry — ${submission.subject}`,
    `Reference: ${reference}`,
    `Submitted: ${new Date().toLocaleString('en-GB')}`,
    '',
    ...submission.fields.filter((field) => field.value.trim()).map((field) => `${field.label}: ${field.value.trim()}`),
  ]
  return lines.join('\n')
}

export function createReference(now: Date = new Date()): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `SAFAC-${date}-${random}`
}

function saveLocally(submission: InquirySubmission, reference: string, text: string): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const existing = raw ? (JSON.parse(raw) as unknown[]) : []
    const entries = Array.isArray(existing) ? existing : []
    entries.push({
      reference,
      kind: submission.kind,
      subject: submission.subject,
      text,
      createdAt: new Date().toISOString(),
    })
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(-MAX_STORED)))
    return true
  } catch {
    return false
  }
}

async function postToEndpoint(submission: InquirySubmission, text: string): Promise<boolean> {
  if (!FORM_ENDPOINT) return false

  const controller = new AbortController()
  const timeout = globalThis.setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        kind: submission.kind,
        subject: submission.subject,
        fields: Object.fromEntries(submission.fields.map((field) => [field.label, field.value])),
        message: text,
        submittedAt: new Date().toISOString(),
        page: typeof window !== 'undefined' ? window.location.href : undefined,
      }),
    })
    return response.ok
  } catch {
    return false
  } finally {
    globalThis.clearTimeout(timeout)
  }
}

/**
 * Delivery strategy, in order of preference:
 *   1. POST to a configured form endpoint and only claim success on HTTP 2xx.
 *   2. Prepare a mailto: link for the visitor to send from their own mail app.
 *   3. Store the enquiry in this browser and give the visitor copyable text.
 *
 * Nothing is ever reported as "received" unless a backend confirmed it.
 */
export async function submitInquiry(submission: InquirySubmission): Promise<SubmitOutcome> {
  const reference = createReference()
  const text = serializeInquiry(submission, reference)

  if (FORM_ENDPOINT) {
    const ok = await postToEndpoint(submission, text)
    if (ok) {
      return {
        type: 'sent',
        text,
        message: 'Thank you — your message has been received by the choir.',
      }
    }
  }

  if (CONTACT.email) {
    const body = `${text}\n\nSent from the ${SITE.short} website.`
    return {
      type: 'email',
      text,
      mailto: `mailto:${CONTACT.email}?subject=${encodeURIComponent(submission.subject)}&body=${encodeURIComponent(body)}`,
      message: 'Your message is ready. Open your email app to send it to the choir.',
    }
  }

  const persisted = saveLocally(submission, reference, text)
  return {
    type: 'manual',
    text,
    reference,
    persisted,
    message: persisted
      ? 'Your message has been saved in this browser, but no delivery channel is connected yet.'
      : 'No delivery channel is connected yet. Copy your message so you do not lose it.',
  }
}
