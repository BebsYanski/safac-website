import { Clock } from 'lucide-react'

import { REHEARSALS } from '../../content/site'

export function RehearsalNote({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1">
        {REHEARSALS.map((rehearsal) => (
          <div key={rehearsal.day}>
            <dt className={`text-sm ${dark ? 'text-ivory-50/65' : 'text-muted'}`}>{rehearsal.day}</dt>
            <dd className={`font-serif text-3xl font-semibold ${dark ? 'text-ivory-50' : 'text-navy-900'}`}>
              {rehearsal.time}
            </dd>
          </div>
        ))}
      </dl>
      <p className={`mt-4 text-xs leading-relaxed ${dark ? 'text-ivory-50/60' : 'text-muted'}`}>
        Rehearsal days and times may change for suitability, as provided in Article XXI of the Constitution. Please
        confirm the latest arrangements with the choir before attending.
      </p>
    </div>
  )
}

export function RehearsalCard({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={dark ? 'bg-navy-900 p-6 text-ivory-50' : 'border border-line bg-ivory-100 p-6'}>
      <p className={`flex items-center gap-2 text-xs font-medium ${dark ? 'text-gold-300' : 'text-gold-700'}`}>
        <Clock size={14} aria-hidden="true" /> Rehearsals
      </p>
      <div className="mt-3">
        <RehearsalNote tone={tone} />
      </div>
    </div>
  )
}
