import { getArticleHref } from '@/lib/articles'
import { getAllArticles } from '@/lib/articles.server'
import { absoluteUrl } from '@/lib/site'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles()
  const latestArticleDate = articles[0]?.date
    ? new Date(`${articles[0].date}T00:00:00.000Z`)
    : new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: latestArticleDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/articles'),
      lastModified: latestArticleDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/life'),
      lastModified: latestArticleDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/projects'),
      lastModified: latestArticleDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/about'),
      lastModified: latestArticleDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(getArticleHref(article.slug)),
    lastModified: new Date(`${article.date}T00:00:00.000Z`),
    changeFrequency: 'monthly',
    priority: article.category === 'articles' ? 0.8 : 0.7,
  }))

  return [...staticRoutes, ...articleRoutes]
}
