'use client'

import { useState } from 'react'
import { CASE_STUDY_LABELS } from '@/data/caseStudies/labels'
import { useActiveSection } from './useActiveSection'

export type SectionNavItem = {
  id: string
  label: string
}

type Props = {
  items: SectionNavItem[]
}

type ListProps = Props & {
  activeId: string
  onSelect?: () => void
}

function SectionList({ items, activeId, onSelect }: ListProps) {
  return (
    <ul role="list">
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onSelect}
              aria-current={isActive ? 'location' : undefined}
              className={`block border-l-2 py-2 pr-2 pl-3 text-[1.0625rem] leading-[1.15] transition-colors hover:bg-(--story-faded) hover:text-(--story-nav-hover,var(--story-accent)) ${
                isActive
                  ? 'border-(--story-accent) font-bold text-(--story-accent)'
                  : 'border-neutral-86 text-(--story-muted,var(--color-neutral-46))'
              }`}
            >
              {item.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function SectionNav({ items }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const activeId = useActiveSection(items.map((item) => item.id))
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  )

  return (
    <>
      <nav
        aria-label={CASE_STUDY_LABELS.sectionNav}
        className="sticky top-22 hidden max-w-67.5 self-start lg:block"
      >
        <SectionList items={items} activeId={activeId} />
      </nav>

      <nav
        aria-label={CASE_STUDY_LABELS.sectionNav}
        className="sticky top-18 z-20 -mx-4 border-b border-neutral-86 bg-(--story-page,var(--color-white)) md:-mx-8 lg:hidden"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="flex w-full items-center justify-between gap-4 p-4 text-left text-[1.0625rem] md:px-8"
        >
          <span className="font-bold text-(--story-accent)">{items[activeIndex]?.label}</span>
          <span className="shrink-0 text-(--story-muted,var(--color-neutral-46))">
            {CASE_STUDY_LABELS.sectionCount(activeIndex + 1, items.length)}{' '}
            <span aria-hidden="true">{isOpen ? '↑' : '↓'}</span>
          </span>
        </button>
        {isOpen && (
          <div className="px-4 pb-4 md:px-8">
            <SectionList items={items} activeId={activeId} onSelect={() => setIsOpen(false)} />
          </div>
        )}
      </nav>
    </>
  )
}
