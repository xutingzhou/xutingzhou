'use client'

import { Article } from '@/components/Article'
import { EmptyState } from '@/components/EmptyState'
import { PaginationGroup } from '@/components/PaginationGroup'
import { SimpleLayout } from '@/components/SimpleLayout'
import { Badge, BadgeButton } from '@/components/ui/badge'
import type { ArticleWithSlug } from '@/lib/articles'
import { capitalize } from '@/lib/word'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'

const PAGE_SIZE = 10

export default function ClientArticles({
  title,
  intro,
  articles,
}: {
  title: string
  intro: string
  articles: ArticleWithSlug[]
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const tag = searchParams.get('tag')?.trim() || null
  const rawPage = Number(searchParams.get('page'))

  const filteredArticles = useMemo(() => {
    if (!tag) return articles
    const normalizedTag = tag.toLowerCase()
    return articles.filter((article) =>
      article.tags?.some((t) => t.toLowerCase() === normalizedTag),
    )
  }, [articles, tag])

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE))
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1
      ? Math.min(Math.floor(rawPage), totalPages)
      : 1

  const articlesPage = useMemo(
    () =>
      filteredArticles.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
      ),
    [filteredArticles, currentPage],
  )

  function handlePageChange(nextPage: number) {
    const params = new URLSearchParams(searchParams.toString())
    if (nextPage <= 1) {
      params.delete('page')
    } else {
      params.set('page', String(nextPage))
    }
    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }

  return (
    <SimpleLayout title={title} intro={intro}>
      <div className="flex min-h-[60vh] flex-col">
        {tag && (
          <div className="mb-8 flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
            <span>当前标签:</span>
            <Badge color="lime">{capitalize(tag)}</Badge>
            <BadgeButton href={pathname} color="zinc">
              清除筛选
            </BadgeButton>
          </div>
        )}
        <div className="flex-1">
          <div className="flex max-w-3xl flex-col space-y-16 md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
            {articlesPage.length > 0 ? (
              articlesPage.map((article) => (
                <Article key={article.slug} article={article} />
              ))
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
        {totalPages > 1 && (
          <div className="mt-6">
            <PaginationGroup
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </SimpleLayout>
  )
}
