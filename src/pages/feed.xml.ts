import rss from '@astrojs/rss'
import { getAllPosts } from '@/lib/content'
import { SITE_AUTHOR, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import type { APIContext } from 'astro'

export async function GET(context: APIContext) {
  const posts = await getAllPosts()

  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site ?? SITE_URL,
    customData: '<language>zh-CN</language>',
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: post.href,
      author: `${SITE_AUTHOR.email} (${post.author})`,
      categories: post.tags,
    })),
  })
}
