import type { NavLink } from '@/data/navigation'

type NavLinksProps = {
  links: NavLink[]
  variant: 'desktop' | 'mobile'
  onNavigate?: () => void
}

const VARIANT_CLASS: Record<NavLinksProps['variant'], string> = {
  desktop: 'hidden p-4 link-hover-underline hover:opacity-70 md:inline',
  mobile:
    'text-[2.75rem] leading-[1.1] font-medium tracking-[-0.03em] link-hover-underline hover:opacity-70',
}

export default function NavLinks({ links, variant, onNavigate }: NavLinksProps) {
  return (
    <>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          onClick={onNavigate}
          className={VARIANT_CLASS[variant]}
        >
          {link.label} ↗
        </a>
      ))}
    </>
  )
}
