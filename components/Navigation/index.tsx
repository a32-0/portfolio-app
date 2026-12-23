'use client'

import type { MouseEvent } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks } from '@/data/navigation'
import { CHAT_CTA } from '@/data/chatbot/ui'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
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

type Props = {
  chatSources: ChatSource[]
}

export default function Navigation({ chatSources }: Props) {
  const pathname = usePathname()
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isLogoHovered, setIsLogoHovered] = useState(false)
  const allowedSources = useMemo(
    () => new Set(chatSources.map((source) => source.path)),
    [chatSources]
  )
  const chat = useChatStream(allowedSources)

  const barRef = useRef<HTMLDivElement>(null)
  const { isScrolled, isOverFooter, release } = useNavScroll(isChatOpen, barRef)

  const shouldRestoreFocus = useRef(false)

  const closeOnEscape = useCallback(() => {
    shouldRestoreFocus.current = true
    setIsChatOpen(false)
  }, [])

  const closeChat = (event?: MouseEvent) => {
    shouldRestoreFocus.current = event?.detail === 0
    setIsChatOpen(false)
  }
  useEscapeKey(isChatOpen, closeOnEscape)

  useEffect(() => {
    if (!isChatOpen) return
    document.documentElement.classList.add('chat-open')
    return () => document.documentElement.classList.remove('chat-open')
  }, [isChatOpen])

  useEffect(() => {
    if (!isChatOpen) return
    const bar = barRef.current
    const background = document.querySelectorAll<HTMLElement>('main, #footer')
    background.forEach((element) => (element.inert = true))
    return () => {
      background.forEach((element) => (element.inert = false))
      if (!shouldRestoreFocus.current) return
      shouldRestoreFocus.current = false
      bar?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true })
    }
  }, [isChatOpen])

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const isHome = pathname === '/'
    release(isHome)
    setIsChatOpen(false)
    if (isHome) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  const openChat = () => {
    if (!isChatOpen) trackEvent(ANALYTICS_EVENTS.chatOpen)
    setIsChatOpen((open) => !open)
  }

  return (
    <nav className="w-full font-sans text-base font-normal">
      <div
        ref={barRef}
        inert={isChatOpen}
        className={`border-b transition-colors duration-200 motion-reduce:transition-none ${getNavAppearance({ pathname, isScrolled, isOverFooter })}`}
      >
        <Container className="flex h-18 items-center justify-between lg:h-20">
          <Link
            href="/"
            aria-label="Back to home"
            className="transition hover:opacity-90"
            onClick={handleLogoClick}
            onPointerEnter={(event) => setIsLogoHovered(event.pointerType === 'mouse')}
            onPointerLeave={() => setIsLogoHovered(false)}
          >
            <Logo size={40} animation={isLogoHovered && !isChatOpen ? 'staring' : 'rest'} />
          </Link>

          <div className="flex items-center md:gap-4">
            <NavLinks links={navLinks} pathname={pathname} />
            <Button
              variant="solid"
              tone={isOverFooter ? 'white' : 'primary'}
              onClick={openChat}
              aria-expanded={isChatOpen}
            >
              {CHAT_CTA}
            </Button>
          </div>
        </Container>
      </div>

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
