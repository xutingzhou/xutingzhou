import { Bilibili } from '@/components/Bilibili'
import { YouTubeLite } from '@/components/YouTubeLite'
import type { MDXComponents } from 'mdx/types'
import Image, { type ImageProps } from 'next/image'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Image: (props: ImageProps) => <Image {...props} alt={props.alt ?? ''} />,
    YouTubeLite: (props: { videoId: string }) => <YouTubeLite {...props} />,
    Bilibili: (props: { videoId: string }) => <Bilibili {...props} />,
  }
}
