'use client'

import type { MouseEvent } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks } from '@/data/navigation'
import { CHAT_CTA } from '@/data/chatbot/ui'
import Button from '@/components/ui/Button'
import IconButton from '@/components/ui/IconButton'
import Logo from '@/components/ui/Logo'
import { CloseIcon, MenuIcon } from '@/components/ui/icons'
import Container from '@/components/Container'
import ChatDrawer from '@/components/Chat/ChatDrawer'
import { useChatStream } from '@/components/Chat/useChatStream'
import type { ChatSource } from '@/lib/chatbot/site-content'
import { ANALYTICS_EVENTS } from '@/data/analytics'
import { trackEvent } from '@/lib/analytics'
import { useNavScroll } from './useNavScroll'
import { useEscapeKey } from './useEscapeKey'
import { getNavAppearance } from './appearance'
import NavLinks from './NavLinks'
import MobileMenu from './MobileMenu'

type Props = {
  chatSources: ChatSource[]
}

export default function Navigation({ chatSources }: Props) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isLogoHovered, setIsLogoHovered] = useState(false)
  const allowedSources = useMemo(
    () => new Set(chatSources.map((source) => source.path)),
    [chatSources]
  )
  const chat = useChatStream(allowedSources)

  const isOverlayOpen = isMenuOpen || isChatOpen
  const { isScrolled, isOverFooter, release } = useNavScroll(isOverlayOpen)

  const [menuPathname, setMenuPathname] = useState(pathname)
  if (menuPathname !== pathname) {
    setMenuPathname(pathname)
    setIsMenuOpen(false)
  }

  const barRef = useRef<HTMLDivElement>(null)
  const restoreFocusTo = useRef<'chat' | 'menu' | null>(null)

  const closeOverlays = useCallback(() => {
    restoreFocusTo.current = isMenuOpen ? 'menu' : 'chat'
    setIsMenuOpen(false)
    setIsChatOpen(false)
  }, [isMenuOpen])

  const closeChat = (event?: MouseEvent) => {
    restoreFocusTo.current = event?.detail === 0 ? 'chat' : null
    setIsChatOpen(false)
  }
  useEscapeKey(isOverlayOpen, closeOverlays)

  useEffect(() => {
    if (!isChatOpen) return
    document.documentElement.classList.add('chat-open')
    return () => document.documentElement.classList.remove('chat-open')
  }, [isChatOpen])

  useEffect(() => {
    if (!isOverlayOpen) return
    const bar = barRef.current
    const background = document.querySelectorAll<HTMLElement>('main, #footer')
    background.forEach((element) => (element.inert = true))
    return () => {
      background.forEach((element) => (element.inert = false))
      const target = restoreFocusTo.current
      restoreFocusTo.current = null
      if (!target) return
      bar
        ?.querySelector<HTMLElement>(`[data-trigger="${target}"] button`)
        ?.focus({ preventScroll: true })
    }
  }, [isOverlayOpen])

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const isHome = pathname === '/'
    release(isHome)
    setIsMenuOpen(false)
    setIsChatOpen(false)
    if (isHome) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  const openChat = () => {
    if (!isChatOpen) trackEvent(ANALYTICS_EVENTS.chatOpen)
    setIsMenuOpen(false)
    setIsChatOpen((open) => !open)
  }

  return (
    <nav className="w-full font-sans text-base font-normal">
      <div
        ref={barRef}
        inert={isChatOpen}
        className={`border-b transition-colors duration-200 motion-reduce:transition-none ${getNavAppearance({ pathname, isScrolled, isOverFooter, isMenuOpen })}`}
      >
        <Container className="flex h-18 items-center justify-between">
          <Link
            href="/"
            aria-label="Back to home"
            className="transition hover:opacity-90"
            onClick={handleLogoClick}
            onPointerEnter={(event) => setIsLogoHovered(event.pointerType === 'mouse')}
            onPointerLeave={() => setIsLogoHovered(false)}
          >
            <Logo size={40} animation={isLogoHovered ? 'default' : 'rest'} />
          </Link>

          <div className="flex items-center md:gap-4">
            <NavLinks links={navLinks} variant="desktop" />
            <div data-trigger="chat">
              <Button
                variant="solid"
                tone={isOverFooter && !isMenuOpen ? 'white' : 'primary'}
                onClick={openChat}
                aria-expanded={isChatOpen}
              >
                {CHAT_CTA}
              </Button>
            </div>
            <div data-trigger="menu" className="-mr-3 md:hidden">
              <IconButton
                variant="plain"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-expanded={isMenuOpen}
                label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </div>
          </div>
        </Container>
      </div>

      <MobileMenu isOpen={isMenuOpen} links={navLinks} onClose={() => setIsMenuOpen(false)} />

      <ChatDrawer
        isOpen={isChatOpen}
        onClose={closeChat}
        chat={chat}
        pathname={pathname}
        sources={chatSources}
      />
    </nav>
  )
}
