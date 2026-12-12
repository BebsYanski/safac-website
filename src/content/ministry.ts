import type { ImageKey } from './images'

export type Ministry = {
  id: string
  short: string
  title: string
  text: string
  points: string[]
  image: ImageKey
}

export const MINISTRIES: Ministry[] = [
  {
    id: 'liturgical',
    short: 'Liturgical Music',
    title: 'Liturgical Music Ministry',
    text: 'Our first and central service: singing at Holy Mass and enriching the Catholic liturgical celebrations of our parish, so that the faithful may pray more deeply through song.',
    points: [
      'Sunday and feast-day Masses',
      'Solemn celebrations of the liturgical year',
      'Music chosen and prepared to serve the rite',
    ],
    image: 'hero',
  },
  {
    id: 'evangelization',
    short: 'Evangelization',
    title: 'Evangelization Through Music',
    text: 'Music carries the Gospel where words alone may not reach. Through what we sing and how we sing it, we seek to share the Christian message of love, peace and hope.',
    points: [
      'Sacred music at parish and community gatherings',
      'Songs that teach and proclaim the faith',
      'Encouraging fellowship with other Christian communities',
    ],
    image: 'performance',
  },
  {
    id: 'training',
    short: 'Musical Training',
    title: 'Musical Training and Development',
    text: 'Every chorister is helped to grow. Rehearsals are where voices are formed, parts are learned and new gifts — in composition, conducting and instruction — are discovered and encouraged.',
    points: [
      'Regular rehearsals and voice-part work',
      'Musical instruction and sight-reading',
      'Opportunities in composition and conducting',
    ],
    image: 'rehearsal',
  },
  {
    id: 'cultural',
    short: 'Cultural Expression',
    title: 'Cultural and Traditional Expression',
    text: 'We enrich Christian liturgy through the cultural and traditional values of our people — their languages, rhythms and instruments — offered in a way that honours the dignity of the Mass.',
    points: [
      'Liturgical music in local languages',
      'Traditional rhythm and instrumentation',
      'Heritage carried faithfully into worship',
    ],
    image: 'celebration',
  },
  {
    id: 'outreach',
    short: 'Community Outreach',
    title: 'Community and Social Outreach',
    text: 'Faith is lived in deeds. Through the corporal works of mercy, we stand beside our members during the important events of their lives and take part in charitable initiatives in the wider community.',
    points: [
      'Supporting members in joy and in bereavement',
      'Corporal works of mercy at least once a year',
      'Participation in charitable initiatives',
    ],
    image: 'outreach',
  },
  {
    id: 'spiritual',
    short: 'Spiritual Development',
    title: 'Spiritual Development',
    text: 'A choir that prays sings differently. We make time for spiritual guidance, retreats and recollections, so that what we sing is first lived in our own hearts.',
    points: ['Spiritual guidance', 'Retreats and recollections', 'Prayer at the heart of choir life'],
    image: 'candles',
  },
]
