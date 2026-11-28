'use client'

import { Article } from '@/components/Article'
import { EmptyState } from '@/components/EmptyState'
import { SimpleLayout } from '@/components/SimpleLayout'
import type { ArticleWithSlug } from '@/lib/articles'
import Fuse from 'fuse.js'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

export default function ClientSearch({
  articles,
}: {
  articles: ArticleWithSlug[]
}) {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')

  const fuse = useMemo(
    () =>
      new Fuse<ArticleWithSlug>(articles, {
        keys: [
          { name: 'title', weight: 0.5 },
          { name: 'tags', weight: 0.3 },
          { name: 'description', weight: 0.2 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [articles],
  )

  const trimmedQuery = query.trim()
  const results = useMemo(() => {
    if (!trimmedQuery) return []
    return fuse.search(trimmedQuery).map((item) => item.item)
  }, [fuse, trimmedQuery])

  return (
    <SimpleLayout
      title="搜索"
      intro="搜索关键字：文章标题、描述和标签。"
    >
      <div className="flex max-w-3xl flex-col space-y-16 md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <search>
          <label htmlFor="blog-search-input" className="sr-only">
            搜索文章内容
          </label>
          <input
            id="blog-search-input"
            type="search"
            name="q"
            placeholder="搜索内容..."
            autoComplete="off"
            className="w-full appearance-none rounded-[calc(var(--radius-md)-1px)] bg-white px-3 py-[calc(--spacing(2)-1px)] shadow-md shadow-zinc-800/5 outline outline-zinc-900/10 placeholder:text-zinc-400 focus:ring-4 focus:ring-teal-500/10 focus:outline-teal-500 sm:text-sm dark:bg-zinc-700/15 dark:text-zinc-200 dark:outline-zinc-700 dark:placeholder:text-zinc-500 dark:focus:ring-teal-400/10 dark:focus:outline-teal-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </search>
        {trimmedQuery && results.length === 0 ? (
          <EmptyState />
        ) : (
          results.map((res) => <Article key={res.slug} article={res} />)
        )}
      </div>
    </SimpleLayout>
  )
}
