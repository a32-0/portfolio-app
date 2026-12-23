import { ANALYTICS_EVENTS, type AnalyticsEvent } from './analytics'
import { footerContent } from './footer'

export type SocialLink = {
  label: string
  href: string
  event?: AnalyticsEvent
}

export const emailLink: SocialLink = {
  label: 'Email',
  href: `mailto:${footerContent.contactEmail}`,
}

export const socialLinks: SocialLink[] = [
  { ...emailLink, event: ANALYTICS_EVENTS.emailFooter },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/armandorour/',
    event: ANALYTICS_EVENTS.linkedinFooter,
  },
]
