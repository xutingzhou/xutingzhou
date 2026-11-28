import { Article } from '@/components/Article'
import ClientArticles from '@/components/ClientArticles'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getArticlesByCategory } from '@/lib/articles.server'
import { SITE_NAME } from '@/lib/site'
import type { Metadata } from 'next'
import { Suspense } from 'react'

const title = 'Life'
const description =
  '记录许汀洲的真实生活体验、食谱、健康记录与对未来生活的向往。'
const heading = '去一个普通的地方，过着普通的生活'
const intro =
  '人生有三把钥匙：接受、改变、离开。不能接受就改变，改变不了就离开。少问别人为什么，多问自己凭什么。'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/life',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${title} - ${SITE_NAME}`,
    description,
    url: '/life',
  },
}

export default function LifeIndex() {
  const articles = getArticlesByCategory('life')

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
