import { footerContent } from './footer'
import { socialLinks } from './social'

export type NavLink = {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Email', href: `mailto:${footerContent.contactEmail}` },
  ...socialLinks,
]
