import Container from '@/components/Container'
import type { NavLink } from '@/data/navigation'
import NavLinks from './NavLinks'

type MobileMenuProps = {
  isOpen: boolean
  links: NavLink[]
  onClose: () => void
}

export default function MobileMenu({ isOpen, links, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 -z-10 overflow-y-auto bg-white text-black transition-opacity duration-200 md:hidden starting:opacity-0">
      <Container className="flex flex-col items-start gap-6 pt-30 pb-12">
        <NavLinks links={links} variant="mobile" onNavigate={onClose} />
      </Container>
    </div>
  )
}
