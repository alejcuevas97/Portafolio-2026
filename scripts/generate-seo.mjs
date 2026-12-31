import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const configuredUrl = process.env.SITE_URL ?? 'https://alejandrocuevas.dev'
const parsedUrl = new URL(configuredUrl)

if (parsedUrl.protocol !== 'https:' || parsedUrl.pathname !== '/' || parsedUrl.search || parsedUrl.hash) {
  throw new Error('SITE_URL must be an HTTPS origin without a path, query, or fragment.')
}

const siteUrl = `${parsedUrl.origin}/`
const outputDirectory = resolve('dist')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc></url>
</urlset>
`

await mkdir(outputDirectory, { recursive: true })
await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap)
await writeFile(resolve(outputDirectory, 'robots.txt'), `User-agent: *
Allow: /
Sitemap: ${siteUrl}sitemap.xml
`)

const htmlPath = resolve(outputDirectory, 'index.html')
const html = await readFile(htmlPath, 'utf8')
await writeFile(htmlPath, html.replaceAll('https://alejandrocuevas.dev', parsedUrl.origin))
