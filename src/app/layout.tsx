import type { Metadata, Viewport } from 'next'

import { Providers } from '@/app/providers'
import { JsonLd } from '@/components/JsonLd'
import { Layout } from '@/components/Layout'
import {
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_DEFAULT,
  SITE_URL,
  absoluteUrl,
} from '@/lib/site'

import '@/styles/tailwind.css'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s - ${SITE_NAME}`,
    default: SITE_TITLE_DEFAULT,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_AUTHOR.name, url: SITE_URL }],
  creator: SITE_AUTHOR.name,
  publisher: SITE_AUTHOR.name,
  keywords: [
    '许汀洲',
    'Jimmy Xu',
    'Xu’s Blog',
    '软件开发',
    '前端开发',
    'React',
    'Next.js',
    'Hono',
    'Electron',
    'React Native',
    '技术博客',
  ],
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': [
        {
          url: absoluteUrl('/feed.xml'),
          title: `${SITE_NAME} RSS Feed`,
        },
      ],
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
    creator: SITE_AUTHOR.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'zh-CN',
      publisher: {
        '@id': `${SITE_URL}/#person`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_AUTHOR.name,
      alternateName: SITE_AUTHOR.alternateName,
      url: SITE_URL,
      email: `mailto:${SITE_AUTHOR.email}`,
      jobTitle: 'Software Developer',
      sameAs: [
        `https://x.com/${SITE_AUTHOR.twitter.replace('@', '')}`,
        SITE_AUTHOR.github,
        SITE_AUTHOR.instagram,
        SITE_AUTHOR.kofi,
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <JsonLd data={websiteJsonLd} />
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
