import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  author: z.string().default('Jimmy Xu'),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  private: z.boolean().default(false),
  weightData: z
    .array(
      z.object({
        day: z.number(),
        weight: z.number(),
      }),
    )
    .optional(),
})

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: postSchema,
})

const life = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/life' }),
  schema: postSchema,
})

export const collections = { articles, life }
