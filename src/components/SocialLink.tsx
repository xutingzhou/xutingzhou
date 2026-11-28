import { Tooltip } from './ui/tooltip'

export function SocialLinkWithText({
  href,
  children,
  icon: Icon,
}: {
  href: string
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  children: React.ReactNode
}) {
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="group flex text-sm font-medium"
    >
      <Icon
        aria-hidden
        className="h-6 w-6 flex-none transition group-hover:fill-zinc-300 dark:group-hover:fill-zinc-500"
      />
      <span className="ml-4">{children}</span>
    </a>
  )
}

export function SocialLink({
  icon: Icon,
  tooltip,
  href,
  ...props
}: React.ComponentPropsWithoutRef<'a'> & {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  tooltip: string
  href: string
}) {
  const isExternal = href.startsWith('http')

  return (
    <Tooltip tooltip={tooltip}>
      <a
        href={href}
        className="group -m-1 inline-block p-1"
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...props}
      >
        <Icon
          aria-hidden
          className="h-6 w-6 transition group-hover:fill-zinc-300 dark:group-hover:fill-zinc-500"
        />
      </a>
    </Tooltip>
  )
}
