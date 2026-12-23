'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import {
  CHAT_NAME,
  CHAT_WELCOME_MESSAGE,
  INITIAL_SUGGESTIONS,
  LOADING_PHRASES,
  STORY_SUGGESTIONS,
} from '@/data/chatbot/ui'
import { ANALYTICS_EVENTS } from '@/data/analytics'
import { trackEvent } from '@/lib/analytics'
import type { ChatStream } from './useChatStream'
import { useKeyboardInset } from './useKeyboardInset'
import ChatHeader from './ChatHeader'
import WelcomeMessage from './WelcomeMessage'
import UserMessage from './UserMessage'
import BotMessage from './BotMessage'
import SuggestionsList from './SuggestionsList'
import ChatComposer from './ChatComposer'
import SourceLinks from './SourceLinks'
import type { ChatSource } from '@/lib/chatbot/site-content'

type Props = {
  isOpen: boolean
  onClose: (event?: MouseEvent) => void
  chat: ChatStream
  pathname: string
  sources: ChatSource[]
}

export default function ChatDrawer({ isOpen, onClose, chat, pathname, sources }: Props) {
  const { messages, suggestions, sendMessage, isLoading, error } = chat
  const sourceLabels = useMemo(
    () => new Map(sources.map((source) => [source.path, source.label])),
    [sources]
  )
  const panelRef = useRef<HTMLDivElement>(null)
  const keyboardInset = useKeyboardInset(panelRef, isOpen)
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const [loadingPhrase, setLoadingPhrase] = useState(LOADING_PHRASES[0])
  const wasLoading = useRef(false)
  useEffect(() => {
    if (isLoading && !wasLoading.current) {
      setLoadingPhrase(LOADING_PHRASES[Math.floor(Math.random() * LOADING_PHRASES.length)])
    }
    wasLoading.current = isLoading
  }, [isLoading])

  const hasStarted = messages.length > 0
  const [askedPathname, setAskedPathname] = useState<string | null>(null)
  const storySuggestions =
    askedPathname === pathname ? undefined : STORY_SUGGESTIONS[pathname.replace('/work/', '')]
  const activeSuggestions = storySuggestions ?? (hasStarted ? suggestions : INITIAL_SUGGESTIONS)
  const lastMessage = messages[messages.length - 1]
  const isAwaitingFirstToken = isLoading && !lastMessage?.content

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [messages, isLoading])

  const ask = (prompt: string) => {
    trackEvent(ANALYTICS_EVENTS.chatQuestion)
    setAskedPathname(pathname)
    sendMessage(prompt)
  }

  const submit = () => {
    if (!input.trim() || isLoading) return
    ask(input)
    setInput('')
  }

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Chat with ${CHAT_NAME}`}
        inert={!isOpen}
        style={keyboardInset ? { paddingBottom: keyboardInset + 16 } : undefined}
        className={`bg-chat-bg fixed inset-y-0 right-0 z-50 flex w-full flex-col px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] motion-reduce:transition-none! sm:w-120 sm:px-6 ${
          isOpen
            ? 'visible translate-x-0 opacity-100 [transition:translate_300ms,opacity_300ms]'
            : 'invisible translate-x-full opacity-0 [transition:translate_300ms,opacity_300ms,visibility_0s_300ms]'
        }`}
      >
        <ChatHeader onClose={onClose} />

        <div
          ref={scrollRef}
          role="log"
          aria-label={CHAT_NAME}
          aria-busy={isLoading}
          className="chat-scroll motion-safe:scroll-smooth -mx-4 px-4 sm:-mx-6 sm:px-6 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto py-6"
        >
          {!hasStarted && <WelcomeMessage isLive={isOpen}>{CHAT_WELCOME_MESSAGE}</WelcomeMessage>}

          {messages.map((message) =>
            message.role === 'user' ? (
              <UserMessage key={message.id}>{message.content}</UserMessage>
            ) : (
              message.content.length > 0 && (
                <Fragment key={message.id}>
                  <BotMessage
                    className="text-chat-text whitespace-pre-wrap"
                    isThinking={isLoading && message.id === lastMessage?.id}
                  >
                    {message.content}
                  </BotMessage>
                  {message.sources && (
                    <SourceLinks
                      paths={message.sources}
                      labels={sourceLabels}
                      onNavigate={onClose}
                    />
                  )}
                </Fragment>
              )
            )
          )}

          {isAwaitingFirstToken && (
            <BotMessage className="text-chat-text-muted" isThinking>
              {loadingPhrase}
              <span aria-hidden="true">
                <span className="ellipsis-dot">.</span>
                <span className="ellipsis-dot">.</span>
                <span className="ellipsis-dot">.</span>
              </span>
            </BotMessage>
          )}

          {error && (
            <p
              role="alert"
              className="bg-onkkos-faded p-4 text-base leading-[1.4] font-medium text-onkkos-main"
            >
              {error}
            </p>
          )}

          {!isLoading && <SuggestionsList suggestions={activeSuggestions} onSelect={ask} />}
        </div>

        <ChatComposer
          value={input}
          onChange={setInput}
          onSubmit={submit}
          isLoading={isLoading}
          focusTrigger={isOpen}
        />
      </div>
    </>
  )
}
