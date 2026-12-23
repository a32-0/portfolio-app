import Container from '@/components/Container'
import StoryMedia from '@/components/Story/StoryMedia'
import StoryMeta from '@/components/Story/StoryMeta'
import type { Story, StoryMedia as Media } from '@/data/stories'

type Props = {
  story: Story
  standfirst: string
}

const MEDIA_ASPECT: Record<Media['kind'], string> = {
  form: 'aspect-4/5 md:aspect-4/3 lg:aspect-4/5',
  chat: 'aspect-160/179 md:aspect-13/10',
  wide: 'aspect-square md:aspect-400/217',
  phone: 'aspect-91/68',
  component: 'aspect-31/25 max-w-155',
}

export default function StoryHeader({ story, standfirst }: Props) {
  const { product, meta, headline, media } = story
  const isSplit = media.kind === 'form'
  const isMediaFirst = media.kind === 'phone'

  const picture = (
    <StoryMedia media={media} className={`w-full ${MEDIA_ASPECT[media.kind]}`} isPriority />
  )

  const title = (
    <h1 className="text-display-story font-bold text-balance text-(--story-title,var(--color-white))">
      {headline}
    </h1>
  )
  const lead = (
    <p
      className={`text-label font-medium text-white ${media.kind === 'chat' ? 'lg:max-w-155' : ''}`}
    >
      {standfirst}
    </p>
  )

  return (
    <header className="bg-(--story) pt-26 pb-12 text-white lg:pt-25">
      {isSplit ? (
        <Container className="grid gap-8 lg:grid-cols-[620fr_560fr] lg:gap-5">
          <div className="flex flex-col gap-8 lg:grid lg:grid-rows-[1fr_auto_1fr] lg:gap-4">
            <StoryMeta product={product} meta={meta} />
            <div className="flex flex-col gap-8 lg:gap-4">
              {title}
              {lead}
            </div>
          </div>
          {picture}
        </Container>
      ) : (
        <Container className="grid gap-8 lg:grid-cols-[270fr_910fr] lg:gap-x-5">
          <StoryMeta product={product} meta={meta} />
          <div className="flex flex-col gap-8 lg:gap-5">
            {isMediaFirst ? (
              <>
                <div className="order-last lg:order-first">{picture}</div>
                <div className="flex flex-col gap-8 lg:max-w-155 lg:gap-4">
                  {title}
                  {lead}
                </div>
              </>
            ) : (
              <>
                {title}
                <div className="order-last lg:order-none">{picture}</div>
                {lead}
              </>
            )}
          </div>
        </Container>
      )}
    </header>
  )
}
