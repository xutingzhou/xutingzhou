import { getArticleHref } from '@/lib/articles'
import { getAllArticles } from '@/lib/articles.server'
import {
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from '@/lib/site'
import { Feed } from 'feed'

export const dynamic = 'force-static'

export function GET() {
  const articles = getAllArticles()
  const updated = articles[0]?.date
    ? new Date(`${articles[0].date}T00:00:00.000Z`)
    : new Date()

  const author = {
    name: SITE_AUTHOR.name,
    email: SITE_AUTHOR.email,
    link: SITE_URL,
  }

  const feed = new Feed({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    id: SITE_URL,
    link: SITE_URL,
    language: 'zh-CN',
    image: absoluteUrl('/opengraph-image'),
    favicon: absoluteUrl('/favicon.ico'),
    copyright: `All rights reserved ${new Date().getFullYear()}, ${SITE_AUTHOR.name}`,
    updated,
    feedLinks: {
      rss2: absoluteUrl('/feed.xml'),
    },
    author,
  })

  for (const article of articles) {
    const url = absoluteUrl(getArticleHref(article.slug))
    feed.addItem({
      title: article.title,
      id: url,
      link: url,
      description: article.description,
      author: [
        {
          name: article.author || SITE_AUTHOR.name,
          email: SITE_AUTHOR.email,
          link: SITE_URL,
        },
      ],
      date: new Date(`${article.date}T00:00:00.000Z`),
      category: (article.tags ?? []).map((tag) => ({ name: tag })),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
