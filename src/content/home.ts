import type { ImageKey } from './images'
import type { PageKey } from './site'

export const IDENTITY_THREADS = [
  {
    title: 'Faith & Worship',
    text: 'Promoting prayerful singing and enriching Christian liturgy.',
  },
  {
    title: 'Music & Evangelization',
    text: 'Using music as an instrument for spreading the Gospel.',
  },
  {
    title: 'Fellowship & Fraternity',
    text: 'Building meaningful relationships rooted in Christian love.',
  },
  {
    title: 'Service & Compassion',
    text: 'Supporting members, the Church and the wider community through acts of charity.',
  },
] as const

/** The five aims in Article III of the SAFAC Constitution. */
export const AIMS = [
  'To promote prayerful singing and evangelization through music.',
  'To enrich our Christian liturgy by injecting and projecting our cultural and traditional values.',
  'To encourage ecumenism and to raise funds for the upkeep of the choir and the church.',
  'To carry out corporal works of mercy at least once a year.',
  'To foster the moral, spiritual and musical upbringing of choristers.',
] as const

export const ROMAN_NUMERALS = ['i', 'ii', 'iii', 'iv', 'v'] as const

export type Activity = {
  title: string
  text: string
  image: ImageKey
  span: string
  to: PageKey
  path: string
}

export const ACTIVITIES: Activity[] = [
  {
    title: 'Liturgical Celebrations',
    text: 'Leading the faithful in song at Holy Mass and the great feasts of the Church year.',
    image: 'hero',
    span: 'sm:col-span-2 lg:row-span-2',
    to: 'ministry',
    path: '/ministry',
  },
  {
    title: 'Choir Rehearsals',
    text: 'Where voices are trained and music is prepared with care.',
    image: 'rehearsal',
    span: '',
    to: 'ministry',
    path: '/ministry',
  },
  {
    title: 'Musical Performances',
    text: 'Sacred music offered beyond the Sunday liturgy.',
    image: 'performance',
    span: '',
    to: 'events',
    path: '/events',
  },
  {
    title: 'Spiritual Retreats',
    text: 'Time apart for prayer, recollection and renewal.',
    image: 'retreat',
    span: '',
    to: 'ministry',
    path: '/ministry',
  },
  {
    title: 'Social & Fellowship',
    text: 'Sharing life, meals and celebrations as one family.',
    image: 'fellowship',
    span: '',
    to: 'events',
    path: '/events',
  },
  {
    title: 'Community Outreach & Charity',
    text: 'Corporal works of mercy within and beyond the parish.',
    image: 'outreach',
    span: 'sm:col-span-2 lg:col-span-1',
    to: 'ministry',
    path: '/ministry',
  },
]
