/**
 * GitHub Pages does not know about client-side routes. Copying index.html to
 * 404.html makes the host serve the SPA shell for deep links such as /about,
 * while the router renders the correct page.
 */
import { copyFile, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')

await copyFile(resolve(dist, 'index.html'), resolve(dist, '404.html'))

// Keep the sitemap's host aligned with the configured public URL when present.
const siteUrl = (process.env.VITE_SITE_URL || 'https://bebsyanski.github.io/safac-website').replace(/\/$/, '')
const routes = [
  '/',
  '/about',
  '/ministry',
  '/membership',
  '/events',
  '/invite',
  '/contact',
  '/constitution',
  '/privacy',
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')}
</urlset>
`

await writeFile(resolve(dist, 'sitemap.xml'), sitemap)

const robotsPath = resolve(dist, 'robots.txt')
const robots = await readFile(robotsPath, 'utf8')
await writeFile(robotsPath, robots.replace('__SITEMAP_URL__', `${siteUrl}/sitemap.xml`))

console.log(`postbuild: wrote 404.html, sitemap.xml and robots.txt for ${siteUrl}`)
