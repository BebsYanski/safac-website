import type { ImageKey } from './images'

export type GalleryCategory = 'Christmas Uniform Launch' | 'Anniversary Celebration' | 'Choir & Church' | 'Greetings'

export type GalleryPhoto = {
  image: ImageKey
  category: GalleryCategory
  caption: string
  tall: boolean
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Christmas Uniform Launch',
  'Anniversary Celebration',
  'Choir & Church',
  'Greetings',
]

export const PHOTOS: GalleryPhoto[] = [
  {
    image: 'uniformIndoorWide',
    category: 'Christmas Uniform Launch',
    caption: 'Choir and faithful gathered inside the church',
    tall: false,
  },
  {
    image: 'uniformSeated',
    category: 'Christmas Uniform Launch',
    caption: 'Choir members seated together inside the church',
    tall: true,
  },
  {
    image: 'uniformStanding',
    category: 'Christmas Uniform Launch',
    caption: 'Choristers standing together inside the church',
    tall: true,
  },
  {
    image: 'uniformGroupOutdoor',
    category: 'Christmas Uniform Launch',
    caption: 'The choir gathered outside the church in the Christmas uniform',
    tall: false,
  },
  {
    image: 'uniformGroupPortrait',
    category: 'Christmas Uniform Launch',
    caption: 'Choir members gathered outside in the Christmas uniform',
    tall: false,
  },
  {
    image: 'uniformPair',
    category: 'Christmas Uniform Launch',
    caption: 'Two choristers in white and orange Christmas uniforms',
    tall: true,
  },
  {
    image: 'uniformTrio',
    category: 'Christmas Uniform Launch',
    caption: 'Three choir members in the Christmas uniform',
    tall: true,
  },
  {
    image: 'uniformBack',
    category: 'Christmas Uniform Launch',
    caption: 'Choir members seen from behind in the Christmas uniform',
    tall: true,
  },
  {
    image: 'annivSinging',
    category: 'Anniversary Celebration',
    caption: 'Choir members singing during the anniversary celebration',
    tall: false,
  },
  {
    image: 'annivChurchGroup',
    category: 'Anniversary Celebration',
    caption: 'Choir gathered inside the church during the anniversary celebration',
    tall: false,
  },
  {
    image: 'annivStage',
    category: 'Anniversary Celebration',
    caption: 'Choir on stage during the anniversary celebration',
    tall: false,
  },
  {
    image: 'annivCertificate',
    category: 'Anniversary Celebration',
    caption: 'Choir members holding a framed certificate',
    tall: false,
  },
  {
    image: 'annivCakeCutting',
    category: 'Anniversary Celebration',
    caption: 'Cutting the anniversary cake',
    tall: false,
  },
  {
    image: 'annivCakeTable',
    category: 'Anniversary Celebration',
    caption: 'Choir members gathered around the anniversary cake',
    tall: false,
  },
  {
    image: 'annivYellowChoir',
    category: 'Anniversary Celebration',
    caption: 'Choir members in yellow dresses singing',
    tall: false,
  },
  {
    image: 'annivTealChoir',
    category: 'Anniversary Celebration',
    caption: 'Choir members in teal singing together',
    tall: true,
  },
  {
    image: 'annivMeal',
    category: 'Anniversary Celebration',
    caption: 'A shared meal during the anniversary celebration',
    tall: false,
  },
  {
    image: 'annivBlueTrio',
    category: 'Anniversary Celebration',
    caption: 'Three choir members in matching blue shirts',
    tall: false,
  },
  {
    image: 'choirPairPortrait',
    category: 'Choir & Church',
    caption: 'Two choir members in white and orange uniforms',
    tall: true,
  },
  {
    image: 'choirChurchGroup',
    category: 'Choir & Church',
    caption: 'The choir gathered in front of the church',
    tall: false,
  },
  {
    image: 'greetingChristmas',
    category: 'Greetings',
    caption: '“Merry Christmas from SAFAC”',
    tall: true,
  },
  {
    image: 'greetingThanks',
    category: 'Greetings',
    caption: '“Thank You & Merry Christmas & Happy New Year”',
    tall: false,
  },
]
