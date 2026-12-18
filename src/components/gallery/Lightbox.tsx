import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

import type { GalleryPhoto } from '../../content/gallery'
import { IMG } from '../../content/images'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'

export function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: GalleryPhoto[]
  index: number | null
  onClose: () => void
  onMove: (index: number) => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const open = index !== null && photos[index] !== undefined

  useBodyScrollLock(open)

  // Focus is managed only when the dialog opens and closes, not when the
  // visitor moves between images.
  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus())

    return () => {
      window.cancelAnimationFrame(frame)
      previouslyFocused.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open || index === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onMove((index + 1) % photos.length)
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onMove((index - 1 + photos.length) % photos.length)
      }

      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, index, photos.length, onClose, onMove])

  if (!open) return null

  const photo = photos[index]
  const image = IMG[photo.image]

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.caption} — image ${index + 1} of ${photos.length}`}
      className="fixed inset-0 z-50 flex flex-col bg-navy-950/95 motion-safe:animate-[fade-in_160ms_ease-out]"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-ivory-50 sm:px-8">
        <p className="text-sm text-ivory-50/70">
          {index + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close gallery"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-10 sm:px-20"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className="max-h-full max-w-full rounded-sm object-contain"
        />
        <button
          onClick={() => onMove((index - 1 + photos.length) % photos.length)}
          aria-label="Previous image"
          className="absolute left-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ivory-50 hover:bg-white/20 sm:left-6"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          onClick={() => onMove((index + 1) % photos.length)}
          aria-label="Next image"
          className="absolute right-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ivory-50 hover:bg-white/20 sm:right-6"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="px-5 py-5 text-center sm:px-8" onClick={(event) => event.stopPropagation()}>
        <p className="text-xs text-gold-300">{photo.category}</p>
        <p className="mt-1 font-serif text-xl text-ivory-50">{photo.caption}</p>
        <p className="mt-1 text-xs text-ivory-50/50">Illustrative image — not a SAFAC photograph</p>
      </div>
    </div>
  )
}
