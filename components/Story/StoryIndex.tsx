import Link from 'next/link'
import { stories } from '@/data/stories'
import { STORY_THEME_CLASS } from '@/data/storyThemes'

export default function StoryIndex() {
  return (
    <ul className="grid lg:grid-cols-5" role="list">
      {stories.map(({ slug, theme, product, hook }) => (
        <li key={slug} className="flex">
          <Link
            href={`/work/${slug}`}
            className={`flex w-full flex-col justify-between gap-3 bg-(--story) px-4 py-5 text-white -outline-offset-4 outline-highlight-main transition-colors duration-200 hover:bg-(--story-hover) focus-visible:outline-4 md:flex-row md:items-center md:gap-6 md:px-8 lg:min-h-56 lg:flex-col lg:items-start lg:p-6 ${STORY_THEME_CLASS[theme]}`}
          >
            <span className="text-xl leading-[1.18] font-semibold tracking-[-0.01em] xl:text-[1.375rem]">
              {hook}
            </span>
            <span className="shrink-0 text-sm leading-[1.2] font-medium md:w-60 lg:w-auto">
              {product} <span aria-hidden="true">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
