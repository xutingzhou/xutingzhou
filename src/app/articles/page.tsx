import { Article } from '@/components/Article'
import ClientArticles from '@/components/ClientArticles'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getArticlesByCategory } from '@/lib/articles.server'
import { SITE_NAME } from '@/lib/site'
import type { Metadata } from 'next'
import { Suspense } from 'react'

const title = 'Articles'
const description =
  '记录许汀洲关于软件开发、编程语言、工程实践与技术学习的全部文章。'
const heading = '不患人之不能，而患己之不勉。'
const intro = 'All of my thoughts on programming, learning, and more.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/articles',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${title} - ${SITE_NAME}`,
    description,
    url: '/articles',
  },
}

export default function ArticlesPage() {
  const articles = getArticlesByCategory('articles')

  return (
    <Suspense
      fallback={
        <SimpleLayout title={heading} intro={intro}>
          <div className="flex max-w-3xl flex-col space-y-16 md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
            {articles.slice(0, 10).map((article) => (
              <Article key={article.slug} article={article} />
            ))}
          </div>
        </SimpleLayout>
      }
    >
      <ClientArticles title={heading} intro={intro} articles={articles} />
    </Suspense>
  )
}
