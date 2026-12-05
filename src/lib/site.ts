const rawSiteUrl = (
  import.meta.env.PUBLIC_SITE_URL || 'https://www.xutingzhou.me'
).trim()

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '')
export const SITE_NAME = 'Xu’s Blog'
export const SITE_TITLE_DEFAULT =
  'Xu’s Blog - 许汀洲的个人博客 | 软件开发与生活记录'
export const SITE_DESCRIPTION =
  '我是许汀洲（Jimmy Xu），一名软件开发者。这里记录我在软件开发、编程技术、开源工具与日常生活中的思考与实践。'

export const SITE_AUTHOR = {
  name: 'Jimmy Xu',
  alternateName: '许汀洲',
  email: 'hi@xutingzhou.me',
  url: SITE_URL,
  twitter: '@tingzhouxu',
  github: 'https://github.com/xutingzhou',
  instagram: 'https://www.instagram.com/xutingzhou_/',
  kofi: 'https://ko-fi.com/xutingzhou',
} as const

export function absoluteUrl(path = ''): string {
  if (!path || path === '/') {
    return SITE_URL
  }
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}
