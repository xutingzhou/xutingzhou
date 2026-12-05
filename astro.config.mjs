import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

const siteUrl = (
  process.env.PUBLIC_SITE_URL || 'https://www.xutingzhou.me'
).replace(/\/+$/, '')

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
