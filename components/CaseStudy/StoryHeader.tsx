import Image from 'next/image'
import Container from '@/components/Container'
import StoryMeta from '@/components/Story/StoryMeta'
import type { Story, StoryImage, StoryMedia } from '@/data/stories'

type Props = {
  story: Story
  standfirst: string
}

const PHONES = ['left-[6.6%] top-[7%]', 'left-[36.3%] top-[12.4%]', 'left-[65.9%] top-[17.6%]']

function Picture({
  image,
  sizes,
  className,
}: {
  image: StoryImage
  sizes: string
  className: string
}) {
  return (
    <Image
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      sizes={sizes}
      quality={90}
      loading="eager"
      fetchPriority="high"
      className={className}
    />
  )
}

function HeaderMedia({ media }: { media: StoryMedia }) {
  switch (media.kind) {
    case 'overlap':
      return (
        <div className="relative aspect-4/5 w-full overflow-hidden bg-(--story-hover)">
          <Picture
            image={media.back}
            sizes="(max-width: 1024px) 150vw, 860px"
            className="absolute top-[11.4%] left-[8.6%] h-auto w-[153.6%] max-w-none rounded-xl"
          />
          <Picture
            image={media.front}
            sizes="(max-width: 1024px) 54vw, 300px"
            className="absolute top-[31.4%] left-[37.9%] h-auto w-[53.6%] rounded-xl shadow-[0_16px_48px_rgb(0_0_0/0.28)]"
          />
        </div>
      )
    case 'cover':
      return (
        <Picture
          image={media.image}
          sizes="(max-width: 1024px) 100vw, 910px"
          className="aspect-13/10 w-full object-cover"
        />
      )
    case 'panel':
      return (
        <Picture
          image={media.image}
          sizes="(max-width: 1024px) 100vw, 910px"
          className="h-auto w-full"
        />
      )
    case 'phones':
      return (
        <div className="relative aspect-91/68 w-full overflow-hidden">
          {media.images.map((image, index) => (
            <Picture
              key={image.src}
              image={image}
              sizes="(max-width: 1024px) 28vw, 250px"
              className={`absolute h-auto w-[27.5%] rounded-[8%/3.7%] ${PHONES[index]}`}
            />
          ))}
        </div>
      )
    case 'card':
      return (
        <div className="relative aspect-31/25 w-full max-w-155 overflow-hidden bg-(--story-hover)">
          <Picture
            image={media.image}
            sizes="(max-width: 1024px) 65vw, 400px"
            className="absolute bottom-[2%] left-[17.7%] h-auto w-[64.5%] rounded-3xl"
          />
        </div>
      )
  }
}

export default function StoryHeader({ story, standfirst }: Props) {
  const { product, meta, headline, media } = story
  const isSplit = media.kind === 'overlap'
  const isMediaFirst = media.kind === 'phones'

  const title = (
    <h1 className="text-display-story font-bold text-balance text-(--story-title,var(--color-white))">
      {headline}
    </h1>
  )
  const lead = (
    <p
      className={`text-xl leading-[1.15] font-medium text-white ${media.kind === 'cover' ? 'lg:max-w-155' : ''}`}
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
          <HeaderMedia media={media} />
        </Container>
      ) : (
        <Container className="grid gap-8 lg:grid-cols-[270fr_910fr] lg:gap-x-5">
          <StoryMeta product={product} meta={meta} />
          <div className="flex flex-col gap-8 lg:gap-5">
            {isMediaFirst ? (
              <>
                <div className="order-last lg:order-first">
                  <HeaderMedia media={media} />
                </div>
                <div className="flex flex-col gap-8 lg:max-w-155 lg:gap-4">
                  {title}
                  {lead}
                </div>
              </>
            ) : (
              <>
                {title}
                <div className="order-last lg:order-none">
                  <HeaderMedia media={media} />
                </div>
                {lead}
              </>
            )}
          </div>
        </Container>
      )}
    </header>
  )
}
