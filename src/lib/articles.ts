import type { Metadata } from 'next'
import { SITE_AUTHOR, SITE_NAME, SITE_URL } from './site'

export interface Article {
  title: string
  description: string
  author: string
  date: string
  category?: string
  tags?: string[]
  private?: boolean
}

export interface ArticleWithSlug extends Article {
  slug: string
  category: string
}

export function getArticleHref(slug: string): string {
  const clean = slug.replace(/^\/+/, '')
  return `/${clean}`
}

export function createArticleMetadata(
  article: Article,
  slug: string,
): Metadata {
  const href = getArticleHref(slug)
  const publishedTime = `${article.date}T00:00:00.000Z`

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author || SITE_AUTHOR.name, url: SITE_URL }],
    keywords: article.tags,
    alternates: {
      canonical: href,
    },
    openGraph: {
      type: 'article',
      locale: 'zh_CN',
      siteName: SITE_NAME,
      title: article.title,
      description: article.description,
      url: href,
      publishedTime,
      modifiedTime: publishedTime,
      authors: [article.author || SITE_AUTHOR.name],
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      creator: SITE_AUTHOR.twitter,
    },
    ...(article.private
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  }
}
