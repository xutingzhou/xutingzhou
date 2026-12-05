import { getAllPosts } from '@/lib/content'
import { formatDate } from '@/lib/formatDate'

export async function GET() {
  const posts = await getAllPosts()

  const payload = posts.map((post) => ({
    title: post.title,
    description: post.description,
    author: post.author,
    date: post.dateStr,
    formattedDate: formatDate(post.date),
    category: post.category,
    tags: post.tags,
    href: post.href,
  }))

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
}
