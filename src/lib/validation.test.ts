import { describe, expect, it } from 'vitest'

import {
  firstErrorField,
  hasErrors,
  isEmail,
  isPhone,
  isTodayOrLater,
  minLength,
  required,
  todayISO,
} from './validation'

describe('isEmail', () => {
  it('accepts ordinary addresses', () => {
    expect(isEmail('choir@example.com')).toBe(true)
    expect(isEmail(' first.last+safac@mail.example.cm ')).toBe(true)
  })

  it('rejects malformed addresses', () => {
    expect(isEmail('')).toBe(false)
    expect(isEmail('choir')).toBe(false)
    expect(isEmail('choir@')).toBe(false)
    expect(isEmail('choir@example')).toBe(false)
    expect(isEmail('choir@example.c')).toBe(false)
    expect(isEmail('choir @example.com')).toBe(false)
  })
})

describe('isPhone', () => {
  it('accepts numbers with at least eight digits', () => {
    expect(isPhone('+237 6 71 23 45 67')).toBe(true)
    expect(isPhone('67123456')).toBe(true)
  })

  it('rejects short or empty numbers', () => {
    expect(isPhone('')).toBe(false)
    expect(isPhone('1234567')).toBe(false)
    expect(isPhone('call me')).toBe(false)
  })
})

describe('todayISO', () => {
  it('returns the local calendar date, not the UTC date', () => {
    // 23:30 UTC on 31 December is already 1 January in UTC+1.
    const lateNewYearEve = new Date('2026-12-31T23:30:00Z')
    const local = new Date(lateNewYearEve.getTime() - lateNewYearEve.getTimezoneOffset() * 60_000)
    expect(todayISO(lateNewYearEve)).toBe(local.toISOString().slice(0, 10))
  })
})

describe('isTodayOrLater', () => {
  const today = '2026-12-12'

  it('accepts today and future dates', () => {
    expect(isTodayOrLater('2026-12-12', today)).toBe(true)
    expect(isTodayOrLater('2027-01-01', today)).toBe(true)
  })

  it('rejects past dates and malformed input', () => {
    expect(isTodayOrLater('2026-12-11', today)).toBe(false)
    expect(isTodayOrLater('', today)).toBe(false)
    expect(isTodayOrLater('12/12/2026', today)).toBe(false)
  })
})

describe('required and minLength', () => {
  it('treats whitespace as missing', () => {
    expect(required('   ')).toBeDefined()
    expect(required('Grace')).toBeUndefined()
  })

  it('counts trimmed characters', () => {
    expect(minLength('  short  ', 10, 'too short')).toBe('too short')
    expect(minLength('  long enough message  ', 10, 'too short')).toBeUndefined()
  })
})

describe('error helpers', () => {
  it('detects and locates errors in declaration order', () => {
    const errors = { name: undefined, email: 'Invalid', message: undefined }
    expect(hasErrors(errors)).toBe(true)
    expect(firstErrorField(errors)).toBe('email')
  })

  it('reports no errors when every field is valid', () => {
    expect(hasErrors({ name: undefined })).toBe(false)
    expect(firstErrorField({ name: undefined })).toBeUndefined()
  })
})
