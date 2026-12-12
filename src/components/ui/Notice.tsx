import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

type Tone = 'info' | 'success' | 'warning' | 'error'

const styles: Record<Tone, { box: string; icon: string; Icon: typeof Info }> = {
  info: { box: 'border-navy-900/20 bg-navy-100/60 text-navy-900', icon: 'text-navy-700', Icon: Info },
  success: {
    box: 'border-emerald-700/25 bg-emerald-50 text-emerald-900',
    icon: 'text-emerald-700',
    Icon: CheckCircle2,
  },
  warning: { box: 'border-gold-500/50 bg-gold-300/15 text-navy-900', icon: 'text-gold-700', Icon: AlertTriangle },
  error: { box: 'border-red-800/25 bg-red-50 text-red-900', icon: 'text-red-700', Icon: XCircle },
}

export function Notice({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: Tone
  title?: ReactNode
  children: ReactNode
  className?: string
}) {
  const { box, icon, Icon } = styles[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-sm border p-5 text-sm', box, className)}>
      <div className="flex gap-3">
        <Icon size={17} className={cn('mt-0.5 shrink-0', icon)} aria-hidden="true" />
        <div className="min-w-0 leading-relaxed">
          {title && <p className="font-medium">{title}</p>}
          <div className={title ? 'mt-1.5' : undefined}>{children}</div>
        </div>
      </div>
    </div>
  )
}

export function ImageDisclosure({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <p className={cn('text-xs leading-relaxed', dark ? 'text-ivory-50/50' : 'text-muted', className)}>
      Illustrative imagery — these images do not depict SAFAC members or SAFAC events. Official choir photographs will
      replace them.
    </p>
  )
}
