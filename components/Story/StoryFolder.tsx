'use client'

import type { ReactNode } from 'react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { STORY_THEME_CLASS, type StoryTheme } from '@/data/storyThemes'

export type StoryFolderItem = {
  slug: string
  theme: StoryTheme
  product: string
  hook: string
  cover: ReactNode
}

type Props = {
  id: string
  items: StoryFolderItem[]
}

const MOTION_MS = 200
const TOP_SPACE = 96
const RISE = 40

let lastFirstSlug: string | null = null

function rememberFirst(slug: string) {
  lastFirstSlug = slug
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function scrollToTabs(root: HTMLElement) {
  const start = window.scrollY
  const distance = root.getBoundingClientRect().top - TOP_SPACE
  if (Math.abs(distance) < 2) return

  const startTime = performance.now()
  const step = (now: number) => {
    const progress = prefersReducedMotion() ? 1 : Math.min(1, (now - startTime) / MOTION_MS)
    const eased = 1 - (1 - progress) ** 3
    window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default function StoryFolder({ id, items }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const [firstSlug, setFirstSlug] = useState(() => lastFirstSlug ?? items[0].slug)

  const first = items.find((item) => item.slug === firstSlug) ?? items[0]
  const ordered = [first, ...items.filter((item) => item !== first)]

  const loadCovers = () => {
    stackRef.current?.querySelectorAll('img').forEach((image) => {
      image.loading = 'eager'
    })
  }

  const choose = (slug: string) => {
    if (slug !== first.slug) {
      rememberFirst(slug)
      flushSync(() => setFirstSlug(slug))
      if (!prefersReducedMotion()) {
        document
          .getElementById(slug)
          ?.animate([{ transform: `translateY(${RISE}px)` }, { transform: 'none' }], {
            duration: MOTION_MS,
            easing: 'ease-out',
          })
      }
    }
    if (rootRef.current) scrollToTabs(rootRef.current)
  }

  return (
    <div id={id} ref={rootRef} className="scroll-mt-24 bg-white [overflow-anchor:none]">
      <ul
        className="hidden overflow-clip lg:grid lg:grid-cols-5"
        role="list"
        onPointerEnter={loadCovers}
        onFocus={loadCovers}
      >
        {items.map(({ slug, theme, product, hook }) => (
          <li key={slug} className="flex">
            <button
              type="button"
              aria-pressed={slug === first.slug}
              onClick={() => choose(slug)}
              className={`folder-tab flex min-h-50 w-full flex-col items-start justify-between gap-3 rounded-t-[20px] bg-(--story) px-6 pt-6 pb-9 text-left text-white -outline-offset-4 outline-highlight-main focus-visible:outline-4 ${STORY_THEME_CLASS[theme]}`}
            >
              <span className="text-xl leading-[1.18] font-semibold tracking-[-0.01em] xl:text-[1.375rem]">
                {hook}
              </span>
              <span className="text-sm font-medium">{product}</span>
            </button>
          </li>
        ))}
      </ul>
      <div ref={stackRef} className="relative isolate overflow-clip">
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-1 bg-(--story) ${STORY_THEME_CLASS[first.theme]}`}
        />
        {ordered.map(({ slug, cover }) => (
          <div key={slug} id={slug} className="story-cover relative">
            {cover}
          </div>
        ))}
      </div>
    </div>
  )
}
