import { ContainerInner, ContainerOuter } from '@/components/Container'
import { links } from '@/constant/navLinks'
import { departureMono } from '@/fonts/departureMono'
import { cn } from '@/lib/cn'
import { CopyrightIcon } from '@phosphor-icons/react/ssr'
import Link from 'next/link'

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="transition hover:text-teal-500 dark:hover:text-teal-400"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200"
              >
                {links.map((nav) => (
                  <NavLink key={nav.href} href={nav.href}>
                    {nav.title}
                  </NavLink>
                ))}
                <a
                  href="/feed.xml"
                  className="transition hover:text-teal-500 dark:hover:text-teal-400"
                >
                  RSS
                </a>
              </nav>
              <p
                className={cn(
                  'flex items-center justify-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500',
                  departureMono.className,
                )}
              >
                <CopyrightIcon aria-hidden="true" /> {new Date().getFullYear()}{' '}
                Jimmy Xu. All rights reserved.
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
