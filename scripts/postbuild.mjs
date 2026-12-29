/**
 * GitHub Pages does not know about client-side routes. Two things happen here:
 *
 * 1. Every known route gets its own `route/index.html` copy of the shell, so a
 *    direct visit returns HTTP 200 (GitHub Pages redirects `/about` to
 *    `/about/`) instead of a 404. This matters for crawlers and link previews.
 * 2. A `404.html` copy remains for genuinely unknown paths, so the SPA still
 *    renders its branded not-found page.
 */
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const shell = resolve(dist, 'index.html')

const routes = [
  '/',
  '/about',
  '/ministry',
  '/membership',
  '/events',
  '/music',
  '/invite',
  '/contact',
  '/constitution',
  '/privacy',
]

for (const route of routes) {
  if (route === '/') continue
  const directory = resolve(dist, route.slice(1))
  await mkdir(directory, { recursive: true })
  await copyFile(shell, resolve(directory, 'index.html'))
}

await copyFile(shell, resolve(dist, '404.html'))

// Keep the sitemap's host aligned with the configured public URL when present.
const siteUrl = (process.env.VITE_SITE_URL || 'https://bebsyanski.github.io/safac-website').replace(/\/$/, '')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')}
</urlset>
`

await writeFile(resolve(dist, 'sitemap.xml'), sitemap)

const robotsPath = resolve(dist, 'robots.txt')
const robots = await readFile(robotsPath, 'utf8')
await writeFile(robotsPath, robots.replace('__SITEMAP_URL__', `${siteUrl}/sitemap.xml`))

console.log(`postbuild: wrote ${routes.length - 1} route shells, 404.html, sitemap.xml and robots.txt for ${siteUrl}`)
