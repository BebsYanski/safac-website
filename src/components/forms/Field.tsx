import { AlertCircle } from 'lucide-react'
import { useId, type ReactNode } from 'react'

import { cn } from '../../lib/cn'

export const inputClass =
  'w-full rounded-sm border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-gold-400/40'

type FieldRenderProps = {
  id: string
  className: string
  'aria-invalid': boolean
  'aria-describedby'?: string
  required?: boolean
}

export function Field({
  name,
  label,
  required,
  optional,
  error,
  hint,
  className,
  children,
}: {
  name: string
  label: string
  required?: boolean
  optional?: boolean
  error?: string
  hint?: string
  className?: string
  children: (props: FieldRenderProps) => ReactNode
}) {
  const id = `field-${name}`
  const hintId = useId()
  const describedBy = error ? `${id}-error` : hint ? hintId : undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-navy-900">
        <span>
          {label}
          {required && <span className="text-gold-700"> *</span>}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children({
        id,
        className: cn(
          inputClass,
          error ? 'border-red-700' : 'border-line hover:border-navy-900/30 focus:border-gold-500',
        ),
        'aria-invalid': Boolean(error),
        'aria-describedby': describedBy,
        required,
      })}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
          <AlertCircle size={13} aria-hidden="true" /> {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
