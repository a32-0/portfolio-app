import Image from 'next/image'
import type { StoryImage, StoryMedia as Media } from '@/data/stories'

type Props = {
  media: Media
}

type PictureProps = {
  image: StoryImage
  sizes: string
  className: string
}

const SHADOW = 'shadow-[0_16px_48px_rgb(0_0_0/0.28)]'

const PHONE_POSITIONS = [
  'lg:left-0 lg:top-0',
  'lg:left-[34.5%] lg:top-22 min-[90rem]:left-[39.12%]',
  'lg:left-[69%] lg:top-44 min-[90rem]:left-[78.24%]',
]

function Picture({ image, sizes, className }: PictureProps) {
  return (
    <Image
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      sizes={sizes}
      quality={90}
      className={`story-picture bg-(--story-hover) ${className}`}
    />
  )
}

export default function StoryMedia({ media }: Props) {
  if (media.kind === 'overlap') {
    return (
      <div className="lg:relative">
        <Picture
          image={media.back}
          sizes="(max-width: 1024px) 100vw, 1010px"
          className={`h-auto w-full rounded-xl lg:absolute lg:top-4 lg:left-0 lg:w-[174%] lg:max-w-none ${SHADOW}`}
        />
        <Picture
          image={media.front}
          sizes="280px"
          className={`hidden h-auto rounded-xl lg:absolute lg:top-28 lg:left-[62%] lg:block lg:w-[48%] ${SHADOW}`}
        />
      </div>
    )
  }

  if (media.kind === 'cover') {
    return (
      <div className="overflow-hidden rounded-xl lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2 lg:rounded-none">
        <Picture
          image={media.image}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="h-auto w-full lg:h-full lg:object-cover"
        />
      </div>
    )
  }

  if (media.kind === 'panel') {
    return (
      <Picture
        image={media.image}
        sizes="(max-width: 1264px) 100vw, 1200px"
        className="h-auto w-full rounded-xl"
      />
    )
  }

  if (media.kind === 'phones') {
    return (
      <div className="flex gap-3 md:gap-4 lg:relative lg:block">
        {media.images.map((image, index) => (
          <Picture
            key={image.src}
            image={image}
            sizes="(max-width: 768px) 240px, 250px"
            className={`h-auto w-60 shrink-0 rounded-2xl md:w-0 md:min-w-0 md:flex-1 lg:absolute lg:w-[31%] lg:rounded-[20px] min-[90rem]:w-[36.76%] ${PHONE_POSITIONS[index]} ${SHADOW}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="lg:relative">
      <Picture
        image={media.image}
        sizes="(max-width: 768px) 100vw, 556px"
        className={`h-auto w-full rounded-xl md:w-105 lg:absolute lg:-top-23 lg:w-full lg:rounded-3xl ${SHADOW}`}
      />
    </div>
  )
}
