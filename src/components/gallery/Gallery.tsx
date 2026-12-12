import { ImageOff } from 'lucide-react'
import { useCallback, useState } from 'react'

import { GALLERY_CATEGORIES, PHOTOS, type GalleryCategory } from '../../content/gallery'
import { IMG } from '../../content/images'
import { ImageDisclosure } from '../ui/Notice'
import { Lightbox } from './Lightbox'

type Filter = 'All' | GalleryCategory

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const shown = filter === 'All' ? PHOTOS : PHOTOS.filter((photo) => photo.category === filter)

  const closeLightbox = useCallback(() => setOpenIndex(null), [])
  const moveLightbox = useCallback((next: number) => setOpenIndex(next), [])

  return (
    <div>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {(['All', ...GALLERY_CATEGORIES] as Filter[]).map((category) => (
          <button
            key={category}
            onClick={() => {
              setFilter(category)
              setOpenIndex(null)
            }}
            aria-pressed={filter === category}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors duration-150 ${
              filter === category
                ? 'border-navy-900 bg-navy-900 text-ivory-50'
                : 'border-line bg-ivory-50 text-navy-900 hover:border-navy-900/40'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {shown.length === 0 ? (
          <div className="flex flex-col items-center rounded-sm border border-dashed border-line bg-ivory-50 px-6 py-20 text-center">
            <ImageOff size={26} className="text-gold-500" aria-hidden="true" />
            <p className="mt-4 font-serif text-2xl text-navy-900">No photographs in this category yet.</p>
            <p className="mt-2 max-w-sm text-sm text-muted">Photographs will be added as the choir shares them.</p>
            <button
              onClick={() => setFilter('All')}
              className="mt-6 text-sm text-navy-900 underline decoration-gold-500 underline-offset-4"
            >
              View all photographs
            </button>
          </div>
        ) : (
          <ul className="columns-1 gap-3 sm:columns-2 lg:columns-3">
            {shown.map((photo, index) => {
              const image = IMG[photo.image]
              return (
                <li key={`${photo.image}-${photo.caption}`} className="mb-3 break-inside-avoid">
                  <button
                    onClick={() => setOpenIndex(index)}
                    className="group relative block w-full overflow-hidden rounded-sm bg-navy-900 text-left"
                    aria-label={`Open image: ${photo.caption}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] group-hover:opacity-90 ${
                        photo.tall ? 'aspect-[4/5]' : 'aspect-[4/3]'
                      }`}
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-navy-950/80 px-4 py-3">
                      <span className="block text-[11px] text-gold-300">{photo.category}</span>
                      <span className="block text-sm text-ivory-50">{photo.caption}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <ImageDisclosure className="mt-6" />
      <Lightbox photos={shown} index={openIndex} onClose={closeLightbox} onMove={moveLightbox} />
    </div>
  )
}
