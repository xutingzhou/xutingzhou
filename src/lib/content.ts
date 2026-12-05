import { type CollectionEntry, getCollection } from 'astro:content'
import { type ReadingStats, getReadingStats } from './readingTime'

export type PostCategory = 'articles' | 'life'
export type PostEntry = CollectionEntry<'articles'> | CollectionEntry<'life'>

export interface PostLink {
  title: string
  href: string
  dateStr: string
}

export interface PostSummary {
  id: string
  slug: string
  href: string
  category: PostCategory
  title: string
  description: string
  author: string
  date: Date
  dateStr: string
  tags: string[]
  readingStats: ReadingStats
  entry: PostEntry
}

export function formatDateISO(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function toSummary(category: PostCategory, entry: PostEntry): PostSummary {
  const cleanId = entry.id.replace(/\/index$/, '')
  const slug = `${category}/${cleanId}`
  return {
    id: cleanId,
    slug,
    href: `/${slug}`,
    category,
    title: entry.data.title,
    description: entry.data.description,
    author: entry.data.author,
    date: entry.data.date,
    dateStr: formatDateISO(entry.data.date),
    tags: entry.data.tags,
    readingStats: getReadingStats(entry.body ?? ''),
    entry,
  }
}

export async function getPostsByCategory(
  category: PostCategory,
): Promise<PostSummary[]> {
  const entries = await getCollection(category, ({ data }) => !data.private)
  return entries
    .map((entry) => toSummary(category, entry))
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const [articles, life] = await Promise.all([
    getPostsByCategory('articles'),
    getPostsByCategory('life'),
  ])
  return [...articles, ...life].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  )
}
