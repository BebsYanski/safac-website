import { useEffect } from 'react'

import { absoluteUrl, BASE_PATH, SITE } from '../content/site'

type Meta = {
  title: string
  description: string
  path: string
  noindex?: boolean
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.appendChild(element)
  }
  element.href = href
}

/** Keeps per-route title, description, canonical and social metadata in sync. */
export function useDocumentMeta({ title, description, path, noindex = false }: Meta) {
  useEffect(() => {
    const fullTitle = title.includes('SAFAC') ? title : `${title} — ${SITE.short}`
    const url = absoluteUrl(path)
    const image = absoluteUrl(`${BASE_PATH}og-image.jpg`)

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertCanonical(url)

    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
  }, [title, description, path, noindex])
}
