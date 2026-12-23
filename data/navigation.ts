import { emailLink } from './social'

export type NavLink = {
  label: string
  href: string
  hiddenOnMobile?: boolean
}

export const navLinks: NavLink[] = [
  { ...emailLink, hiddenOnMobile: true },
  { label: 'About', href: '/about' },
]
