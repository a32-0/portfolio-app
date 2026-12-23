import Link from 'next/link'
import type { NavLink } from '@/data/navigation'

type NavLinksProps = {
  links: NavLink[]
  pathname: string
}

const LINK = 'px-3 py-4 link-hover-underline hover:opacity-70 md:px-4'

export default function NavLinks({ links, pathname }: NavLinksProps) {
  return (
    <>
      {links.map(({ label, href, hiddenOnMobile, event }) =>
        href.startsWith('/') ? (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className={LINK}
          >
            {label}
          </Link>
        ) : (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            data-umami-event={event}
            className={`${LINK} ${hiddenOnMobile ? 'hidden md:inline' : ''}`}
          >
            {label} ↗
          </a>
        )
      )}
    </>
  )
}
