export type ChoirVideo = {
  id: string
  title: string
  description: string
  /** Paths relative to the public base URL. */
  file: string
  poster: string
  duration: string
}

/**
 * Short clips curated from the choir's Christmas uniform launch footage.
 * All clips are muted-by-default, click-to-play MP4s with poster images; no
 * autoplay is used. No captions or transcripts were supplied.
 */
export const VIDEOS: ChoirVideo[] = [
  {
    id: 'choir-voices',
    title: 'Voices of the choir',
    description: 'Choir members singing together during the Christmas uniform launch.',
    file: 'media/videos/choir-voices.mp4',
    poster: 'media/videos/choir-voices-poster.webp',
    duration: '0:30',
  },
  {
    id: 'gathered-in-church',
    title: 'Gathered in church',
    description: 'The choir gathered in the Christmas uniform inside the church.',
    file: 'media/videos/gathered-in-church.mp4',
    poster: 'media/videos/gathered-in-church-poster.webp',
    duration: '0:46',
  },
  {
    id: 'singing-in-church',
    title: 'Singing together',
    description: 'Choristers singing together in church during the uniform launch.',
    file: 'media/videos/singing-in-church.mp4',
    poster: 'media/videos/singing-in-church-poster.webp',
    duration: '0:30',
  },
]
