import { footerContent } from './footer'

export type SocialLink = {
  label: string
  href: string
}

export const emailLink: SocialLink = {
  label: 'Email',
  href: `mailto:${footerContent.contactEmail}`,
}

export const socialLinks: SocialLink[] = [
  emailLink,
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/armandorour/' },
]
