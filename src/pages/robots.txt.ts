import { SITE_URL, absoluteUrl } from '@/lib/site'

export function GET() {
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /thank-you',
    '',
    `Host: ${SITE_URL}`,
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
