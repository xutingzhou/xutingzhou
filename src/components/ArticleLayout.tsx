import { BackButton } from '@/components/BackButton'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { Prose } from '@/components/Prose'
import { BadgeButton } from '@/components/ui/badge'
import { type Article, getArticleHref } from '@/lib/articles'
import { findArticleMeta } from '@/lib/articles.server'
import { formatDate } from '@/lib/formatDate'
import { SITE_AUTHOR, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site'
import { capitalize } from '@/lib/word'

export function ArticleLayout({
  article,
  children,
}: {
  article: Article
  children: React.ReactNode
}) {
  const meta = findArticleMeta(article)
  const category = meta?.category ?? article.category ?? 'articles'
  const categoryHref = `/${category}`
  const categoryLabel = category === 'life' ? 'Life' : 'Articles'
  const articleUrl = meta
    ? absoluteUrl(getArticleHref(meta.slug))
    : absoluteUrl(categoryHref)
  const publishedIso = `${article.date}T00:00:00.000Z`

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.description,
        datePublished: publishedIso,
        dateModified: publishedIso,
        inLanguage: 'zh-CN',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        url: articleUrl,
        author: {
          '@type': 'Person',
          name: article.author || SITE_AUTHOR.name,
          alternateName: SITE_AUTHOR.alternateName,
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Person',
          name: SITE_AUTHOR.name,
          url: SITE_URL,
        },
        keywords: article.tags?.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryLabel,
            item: absoluteUrl(categoryHref),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  }

  return (
    <Container className="mt-16 lg:mt-32">
      <JsonLd data={structuredData} />
      <div className="xl:relative">
        <div className="mx-auto max-w-2xl">
          <BackButton fallbackHref={categoryHref} />
          <article>
            <header className="flex flex-col">
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
                {article.title}
              </h1>
              {article.tags && article.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {article.tags.map((tag) => (
                    <BadgeButton
                      key={tag}
                      color="lime"
                      href={`${categoryHref}?tag=${encodeURIComponent(tag)}`}
                    >
                      {capitalize(tag)}
                    </BadgeButton>
                  ))}
                </div>
              )}
              <time
                dateTime={article.date}
                className="order-first flex items-center text-base text-zinc-400 dark:text-zinc-500"
              >
                <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
                <span className="ml-3">{formatDate(article.date)}</span>
              </time>
            </header>
            <Prose className="mt-8" data-mdx-content>
              {children}
            </Prose>
          </article>
        </div>
      </div>
    </Container>
  )
}
