import { describe, expect, it } from 'vitest'

import { createReference, serializeInquiry } from './submitInquiry'

describe('createReference', () => {
  it('uses the date and a four-character suffix', () => {
    expect(createReference(new Date('2026-12-12T12:00:00Z'))).toMatch(/^SAFAC-20261212-[A-Z0-9]{4}$/)
  })
})

describe('serializeInquiry', () => {
  it('includes the subject, reference and every non-empty field in order', () => {
    const text = serializeInquiry(
      {
        kind: 'membership',
        subject: 'Membership enquiry',
        fields: [
          { label: 'Full name', value: 'Grace Mbah' },
          { label: 'Voice part', value: '   ' },
          { label: 'Email address', value: ' grace@example.com ' },
        ],
      },
      'SAFAC-20261212-ABCD',
    )

    expect(text).toContain('SAFAC website enquiry — Membership enquiry')
    expect(text).toContain('Reference: SAFAC-20261212-ABCD')
    expect(text).toContain('Full name: Grace Mbah')
    expect(text).toContain('Email address: grace@example.com')
    expect(text).not.toContain('Voice part')
  })

  it('separates the header from the fields with a blank line', () => {
    const text = serializeInquiry(
      { kind: 'contact', subject: 'Website contact message', fields: [{ label: 'Message', value: 'Hello' }] },
      'SAFAC-20261212-EFGH',
    )
    const lines = text.split('\n')
    expect(lines[0]).toBe('SAFAC website enquiry — Website contact message')
    expect(lines[3]).toBe('')
    expect(lines[4]).toBe('Message: Hello')
  })
})
