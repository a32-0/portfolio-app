import type { MouseEventHandler } from 'react'
import Link from 'next/link'
import { getStoryThemeClass } from '@/data/storyThemes'

type Props = {
  paths: string[]
  labels: ReadonlyMap<string, string>
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export default function SourceLinks({ paths, labels, onNavigate }: Props) {
  const links = paths.filter((path) => labels.has(path))
  if (links.length === 0) return null

  return (
    <div className="flex flex-col">
      {links.map((path) => (
        <Link
          key={path}
          href={path}
          onClick={onNavigate}
          className={`-outline-offset-3 outline-highlight-main flex items-start justify-between gap-4 bg-(--story,var(--color-black)) p-4 text-base leading-[1.2] font-semibold text-white transition-colors duration-200 hover:bg-(--story-hover,var(--color-neutral-20)) focus-visible:outline-3 ${getStoryThemeClass(path) ?? ''}`}
        >
          {labels.get(path)}
          <span aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  )
}
