/** Shared, dependency-free validation helpers used by every inquiry form. */

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function isPhone(value: string): boolean {
  return value.replace(/\D/g, '').length >= 8
}

/** Local calendar date as YYYY-MM-DD (avoids UTC date drift near midnight). */
export function todayISO(now: Date = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 10)
}

export function isTodayOrLater(value: string, today: string = todayISO()): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= today
}

export function required(value: string): string | undefined {
  return value.trim() ? undefined : 'This field is required.'
}

export function minLength(value: string, length: number, message: string): string | undefined {
  return value.trim().length >= length ? undefined : message
}

export type ValidationResult = Record<string, string | undefined>

export function hasErrors(errors: ValidationResult): boolean {
  return Object.values(errors).some(Boolean)
}

export function firstErrorField(errors: ValidationResult): string | undefined {
  return Object.keys(errors).find((key) => errors[key])
}
