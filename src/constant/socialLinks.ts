export type SocialIconName = 'x' | 'instagram' | 'github' | 'coffee' | 'mail'

export interface SocialLinkItem {
  name: string
  href: string
  icon: SocialIconName
}

export const socialLinks: SocialLinkItem[] = [
  { name: 'Follow on X', href: 'https://x.com/tingzhouxu', icon: 'x' },
  {
    name: 'Follow on Instagram',
    href: 'https://www.instagram.com/xutingzhou_/',
    icon: 'instagram',
  },
  {
    name: 'Follow on GitHub',
    href: 'https://github.com/xutingzhou',
    icon: 'github',
  },
  {
    name: 'Support on ko-fi',
    href: 'https://ko-fi.com/xutingzhou',
    icon: 'coffee',
  },
  {
    name: 'hi@xutingzhou.me',
    href: 'mailto:hi@xutingzhou.me',
    icon: 'mail',
  },
]
