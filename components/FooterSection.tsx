import Container from '@/components/Container'
import { ANALYTICS_EVENTS } from '@/data/analytics'
import { footerContent } from '@/data/footer'
import { socialLinks } from '@/data/social'

export default function FooterSection() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="flex min-h-lvh flex-col bg-primary text-white [--focus-ring:var(--color-highlight-main)] pb-[env(safe-area-inset-bottom)]"
    >
      <Container className="flex flex-1 flex-col items-start justify-end gap-10 md:gap-20">
        <p className="max-w-200">
          <span className="text-display-2xl tracking-[-0.02em] lg:tracking-normal font-medium font-sans text-white">
            {footerContent.cta.sans}
          </span>
          <a
            href={`mailto:${footerContent.contactEmail}`}
            data-umami-event={ANALYTICS_EVENTS.emailFooter}
            className="text-display-2xl tracking-[-0.02em] lg:tracking-normal font-bold font-sans whitespace-nowrap text-white underline decoration-transparent hover:decoration-white transition-colors"
          >
            {footerContent.cta.serif}
          </a>
        </p>

        <nav
          className="self-stretch inline-flex items-center justify-between py-6 font-sans text-base font-normal text-white"
          aria-label="Footer links"
        >
          <p>
            {footerContent.yearPrefix} {currentYear}
          </p>
          <div className="flex h-6 items-center gap-6">
            {socialLinks.map((link) => {
              const isExternal = link.href.startsWith('http') || link.href.startsWith('mailto:')
              const label = `${link.label}${isExternal ? ' ↗' : ''}`
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-umami-event={link.event}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="link-hover-underline transition hover:opacity-70"
                >
                  {label}
                </a>
              )
            })}
          </div>
        </nav>
      </Container>
    </footer>
  )
}
