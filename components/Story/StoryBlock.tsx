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
  form: 'lg:grid lg:min-h-179 lg:grid-cols-[560fr_600fr]',
  chat: 'lg:grid lg:min-h-179 lg:grid-cols-[640fr_520fr]',
  wide: 'lg:h-224',
  phone: 'lg:grid lg:min-h-179 lg:grid-cols-[480fr_680fr]',
  component: 'lg:grid lg:min-h-179 lg:grid-cols-[556fr_604fr]',
}

const MEDIA_ASPECT: Record<Media['kind'], string> = {
  form: 'aspect-150/179 md:aspect-4/3 lg:aspect-auto',
  chat: 'aspect-160/179 md:aspect-4/3 lg:aspect-auto',
  wide: 'aspect-square md:aspect-400/217 lg:aspect-auto lg:min-h-0 lg:flex-1',
  phone: 'aspect-170/179 md:aspect-4/3 lg:aspect-auto',
  component: 'aspect-139/179 md:aspect-4/3 lg:aspect-auto',
}

const MEDIA_FIRST: Media['kind'][] = ['chat', 'component']

export default function StoryBlock({ story }: Props) {
  const { slug, theme, product, meta, headline, media } = story
  const isWide = media.kind === 'wide'

  const title = (
    <h2 className="text-display-story font-bold text-balance text-(--story-title,var(--color-white))">
      <Link href={`/work/${slug}`} className="story-link after:absolute after:inset-0 after:z-10">
        {headline}
      </Link>
    </h2>
  )

  return (
    <section
      className={`overflow-hidden bg-(--story) text-white [--focus-ring:var(--color-highlight-main)] ${STORY_THEME_CLASS[theme]}`}
    >
      <Container className="py-12 md:py-16 lg:py-18">
        <div
          className={`story-card relative flex flex-col gap-8 ${isWide ? 'lg:gap-20' : 'lg:gap-10'} ${GRID[media.kind]}`}
        >
          <div
            className={
              isWide
                ? 'flex flex-col gap-8 lg:grid lg:grid-cols-[270fr_910fr] lg:gap-5'
                : `flex flex-col gap-8 lg:justify-between ${MEDIA_FIRST.includes(media.kind) ? 'lg:col-start-2 lg:row-start-1' : ''}`
            }
          >
            <StoryMeta product={product} meta={meta} />
            {title}
          </div>
          <StoryMedia media={media} className={MEDIA_ASPECT[media.kind]} />
        </div>
      </Container>
    </section>
  )
}
