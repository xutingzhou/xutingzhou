import { getAllPosts } from '@/lib/content'
import { absoluteUrl } from '@/lib/site'

interface SitemapEntry {
  url: string
  lastmod: string
  changefreq: string
  priority: string
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = await getAllPosts()
  const latestDate = posts[0]?.dateStr ?? new Date().toISOString().slice(0, 10)

  const staticEntries: SitemapEntry[] = [
    { url: absoluteUrl('/'), lastmod: latestDate, changefreq: 'weekly', priority: '1.0' },
    { url: absoluteUrl('/articles'), lastmod: latestDate, changefreq: 'weekly', priority: '0.9' },
    { url: absoluteUrl('/life'), lastmod: latestDate, changefreq: 'weekly', priority: '0.8' },
    { url: absoluteUrl('/projects'), lastmod: latestDate, changefreq: 'monthly', priority: '0.8' },
    { url: absoluteUrl('/about'), lastmod: latestDate, changefreq: 'monthly', priority: '0.7' },
  ]

  const postEntries: SitemapEntry[] = posts.map((post) => ({
    url: absoluteUrl(post.href),
    lastmod: post.dateStr,
    changefreq: 'monthly',
    priority: post.category === 'articles' ? '0.8' : '0.7',
  }))

  const allEntries = [...staticEntries, ...postEntries]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
