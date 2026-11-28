import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import autoa from '@/images/logos/autoa.png'
import lightops from '@/images/logos/lightops.png'
import eightXlStudio from '@/images/logos/8xlstudio.webp'
import { SITE_NAME } from '@/lib/site'
import { LinkIcon } from '@phosphor-icons/react/ssr'
import type { Metadata } from 'next'
import Image from 'next/image'

const projects = [
  {
    name: 'AutoA 凹凸阿',
    description: '一个资源站',
    link: {
      href: 'https://www.wwwautoa.com',
      label: 'wwwautoa.com',
    },
    logo: autoa,
  },
  {
    name: '智慧路灯运维平台',
    description: '让城市照明运维更简单、更智能',
    link: {
      href: 'https://www.hyxjz.cn/',
      label: 'hyxjz.cn'
    },
    logo: lightops,
  },
  {
    name: '8xl Studio 超大码工作室',
    description: '准备中',
    link: {
      href: 'https://www.8xlstudio.com/',
      label: '8xlstudio.com'
    },
    logo: eightXlStudio,
  },
]

const title = 'Projects'
const description = '开发与参与的个人作品与软件项目展示。'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${title} - ${SITE_NAME}`,
    description,
    url: '/projects',
  },
}

export default function Projects() {
  return (
    <SimpleLayout
      title="我的一些作品"
      intro="Some do it out of interest, some for fun, and some for money."
    >
      <ul className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                sizes="2rem"
                className="h-8 w-8 object-contain"
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.name}
              </Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon aria-hidden="true" className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
