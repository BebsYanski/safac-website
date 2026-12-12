import type { ImageKey } from './images'

export type GalleryCategory =
  | 'Liturgical Celebrations'
  | 'Choir Performances'
  | 'Rehearsals'
  | 'Retreats & Spiritual Activities'
  | 'Social Events'
  | 'Community Outreach'
  | 'Anniversaries & Special Celebrations'

export type GalleryPhoto = {
  image: ImageKey
  category: GalleryCategory
  caption: string
  tall: boolean
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Liturgical Celebrations',
  'Choir Performances',
  'Rehearsals',
  'Retreats & Spiritual Activities',
  'Social Events',
  'Community Outreach',
  'Anniversaries & Special Celebrations',
]

export const PHOTOS: GalleryPhoto[] = [
  { image: 'hero', category: 'Liturgical Celebrations', caption: 'Singing for the Holy Mass', tall: false },
  { image: 'welcome', category: 'Liturgical Celebrations', caption: 'Voices lifted in prayer', tall: true },
  { image: 'performance', category: 'Choir Performances', caption: 'An evening of sacred music', tall: false },
  { image: 'rehearsal', category: 'Rehearsals', caption: 'Learning a new setting together', tall: false },
  { image: 'candles', category: 'Retreats & Spiritual Activities', caption: 'A moment of recollection', tall: true },
  { image: 'celebration', category: 'Liturgical Celebrations', caption: 'A thanksgiving celebration', tall: false },
  { image: 'fellowship', category: 'Social Events', caption: 'Sharing a meal as one family', tall: false },
  {
    image: 'retreat',
    category: 'Retreats & Spiritual Activities',
    caption: 'Quiet prayer before the altar',
    tall: false,
  },
  { image: 'outreach', category: 'Community Outreach', caption: 'Works of mercy in the community', tall: false },
]

export const VIDEO_CATEGORIES = ['Liturgical music', 'Choir performances', 'Special celebrations'] as const
