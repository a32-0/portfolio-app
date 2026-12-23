import { ANALYTICS_EVENTS, type AnalyticsEvent } from './analytics'
import { emailLink } from './social'

export type NavLink = {
  label: string
  href: string
  hiddenOnMobile?: boolean
  event?: AnalyticsEvent
}

export const navLinks: NavLink[] = [
  { ...emailLink, hiddenOnMobile: true, event: ANALYTICS_EVENTS.emailNavbar },
  { label: 'About', href: '/about' },
]
