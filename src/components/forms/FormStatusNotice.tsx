import { Copy, Mail, RotateCcw } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import type { FormStatus } from '../../hooks/useInquiryForm'
import { copyText } from '../../lib/clipboard'
import type { SubmitOutcome } from '../../lib/submitInquiry'
import { Notice } from '../ui/Notice'

export function FormStatusNotice({
  status,
  outcome,
  onReset,
  fallback,
}: {
  status: FormStatus
  outcome: SubmitOutcome | null
  onReset: () => void
  fallback?: ReactNode
}) {
  const [copiedOutcome, setCopiedOutcome] = useState<SubmitOutcome | null>(null)
  const copied = copiedOutcome === outcome

  if (status === 'submitting' || status === 'idle' || !outcome) return null

  const copy = async () => {
    if (!outcome.text) return
    const ok = await copyText(outcome.text)
    if (ok) setCopiedOutcome(outcome)
  }

  const resetButton = (
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center gap-1.5 text-sm text-navy-900 underline decoration-gold-500 underline-offset-4"
    >
      <RotateCcw size={14} aria-hidden="true" /> Start another
    </button>
  )

  const copyButton = outcome.text ? (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 text-sm text-navy-900 underline decoration-gold-500 underline-offset-4"
    >
      <Copy size={14} aria-hidden="true" /> {copied ? 'Copied' : 'Copy message'}
    </button>
  ) : null

  if (status === 'sent') {
    return (
      <Notice tone="success" title="Thank you — your message has been received.">
        <p>The choir will respond using the contact details you provided.</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {resetButton}
          {copyButton}
        </div>
      </Notice>
    )
  }

  if (status === 'email') {
    return (
      <Notice tone="warning" title="One more step — send the email.">
        <p>{outcome.message}</p>
        <p className="mt-2 text-[13px]">
          Nothing has been sent yet. Your email app will open with the message prepared; press send there to reach the
          choir.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          {outcome.type === 'email' && (
            <a
              href={outcome.mailto}
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-medium text-ivory-50 hover:bg-navy-800"
            >
              <Mail size={15} aria-hidden="true" /> Open email app
            </a>
          )}
          {copyButton}
          {resetButton}
        </div>
      </Notice>
    )
  }

  if (status === 'manual') {
    return (
      <Notice tone="warning" title="No delivery channel is connected yet.">
        <p>{outcome.message}</p>
        <p className="mt-2 text-[13px]">
          {outcome.type === 'manual' && outcome.persisted
            ? `Reference ${outcome.reference}. This enquiry is stored only in this browser — it has not been transmitted.`
            : 'Please copy the message to keep it safe.'}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          {copyButton}
          {resetButton}
        </div>
        {fallback && <div className="mt-4 text-sm">{fallback}</div>}
      </Notice>
    )
  }

  return (
    <Notice tone="error" title="We could not complete that request.">
      <p>{outcome.message}</p>
      <p className="mt-2 text-[13px]">Your message has not been marked as sent. You can copy it and try again.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        {copyButton}
        {resetButton}
      </div>
    </Notice>
  )
}

export function FormPrivacyNote({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`mt-4 text-xs leading-relaxed ${dark ? 'text-ivory-50/55' : 'text-muted'}`}>
      Your details are used only to respond to this enquiry. Read our{' '}
      <Link to="/privacy" className="underline decoration-gold-500 underline-offset-4">
        privacy notice
      </Link>
      .
    </p>
  )
}
