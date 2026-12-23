import Link from 'next/link'
import Container from '@/components/Container'
import { type Story, type StoryMedia as Media } from '@/data/stories'
import { STORY_THEME_CLASS } from '@/data/storyThemes'
import StoryMedia from './StoryMedia'
import StoryMeta from './StoryMeta'

type Props = {
  story: Story
}

const GRID: Record<Media['kind'], string> = {
  overlap: 'lg:min-h-215 lg:grid-cols-[560fr_580fr] lg:gap-x-15 lg:pb-18',
  cover: 'lg:min-h-215 lg:grid-cols-[680fr_520fr] lg:pb-18',
  panel: 'lg:h-260',
  phones: 'lg:min-h-215 lg:grid-cols-[480fr_680fr] lg:gap-x-10 lg:pb-18',
  card: 'lg:min-h-215 lg:grid-cols-[556fr_520fr] lg:gap-x-[10%] lg:pb-18',
}

const MEDIA_FIRST: Media['kind'][] = ['cover', 'card']

export default function StoryBlock({ story }: Props) {
  const { slug, theme, product, meta, headline, media } = story
  const isPanel = media.kind === 'panel'

  const title = (
    <h2 className="text-display-story font-bold text-balance text-(--story-title,var(--color-white))">
      <Link href={`/work/${slug}`} className="story-link after:absolute after:inset-0 after:z-10">
        {headline}
      </Link>
    </h2>
  )

  return (
    <section
      className={`story-block relative overflow-hidden bg-(--story) text-white [--focus-ring:var(--color-highlight-main)] ${STORY_THEME_CLASS[theme]}`}
    >
      <Container
        className={`flex flex-col gap-8 py-12 md:py-16 lg:pt-18 ${isPanel ? 'lg:gap-20 lg:pb-0' : 'lg:grid'} ${GRID[media.kind]}`}
      >
        <div
          className={
            isPanel
              ? 'flex flex-col gap-8 lg:grid lg:grid-cols-[270fr_910fr] lg:gap-5'
              : `flex flex-col gap-8 lg:justify-between ${MEDIA_FIRST.includes(media.kind) ? 'lg:col-start-2 lg:row-start-1' : ''}`
          }
        >
          <StoryMeta product={product} meta={meta} />
          {title}
        </div>
        <StoryMedia media={media} />
      </Container>
    </section>
  )
}
