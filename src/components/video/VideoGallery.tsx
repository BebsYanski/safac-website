import { assetUrl } from '../../content/site'
import { VIDEOS } from '../../content/videos'

/**
 * Click-to-play video gallery. Uses native controls and metadata-only
 * preloading so nothing downloads until the visitor chooses to play it.
 */
export function VideoGallery() {
  return (
    <div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {VIDEOS.map((video) => (
          <figure key={video.id} className="flex flex-col overflow-hidden rounded-sm border border-line bg-ivory-50">
            <video
              controls
              playsInline
              preload="metadata"
              poster={assetUrl(video.poster)}
              aria-label={`${video.title} (${video.duration})`}
              className="aspect-video w-full bg-navy-950 object-cover"
            >
              <source src={assetUrl(video.file)} type="video/mp4" />
              Your browser cannot play this video.{' '}
              <a href={assetUrl(video.file)} className="text-link">
                Download the MP4
              </a>
              .
            </video>
            <figcaption className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-[11px] tracking-wide text-gold-700 uppercase">Video · {video.duration}</p>
              <h3 className="mt-2 font-serif text-2xl leading-tight font-semibold text-navy-900">{video.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{video.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
        Clips play with sound and have no captions because no transcript was supplied. They are short excerpts from the
        choir’s Christmas uniform launch footage.
      </p>
    </div>
  )
}
