import { getAllArticles } from '@/lib/articles.server'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import ClientSearch from './ClientSearch'

export const metadata: Metadata = {
  title: 'Search',
  description: '搜索 Xu’s Blog 上的技术文章与生活记录。',
  alternates: {
    canonical: '/search',
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SearchPage() {
  const articles = getAllArticles()

  return (
    <Suspense>
      <ClientSearch articles={articles} />
    </Suspense>
  )
}
