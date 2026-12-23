import { getImageProps } from 'next/image'
import type { StoryMedia as Media } from '@/data/stories'

type Props = {
  media: Media
  className: string
  isPriority?: boolean
}

const PIECE: Record<Media['kind'], { className: string; sizes: string }> = {
  form: { className: 'w-[80%] max-w-120', sizes: '(max-width: 640px) 80vw, 480px' },
  chat: { className: 'w-[81%] max-w-130', sizes: '(max-width: 640px) 81vw, 520px' },
  wide: { className: 'w-[90%] max-w-270', sizes: '(max-width: 1200px) 90vw, 1080px' },
  phone: {
    className: 'absolute top-[10%] left-1/2 w-[59%] max-w-100 -translate-x-1/2',
    sizes: '(max-width: 680px) 59vw, 400px',
  },
  component: { className: 'w-[84%] max-w-118', sizes: '(max-width: 560px) 84vw, 472px' },
}

export default function StoryMedia({ media, className, isPriority = false }: Props) {
  const { kind, image, mobileImage } = media
  const piece = PIECE[kind]
  const common = {
    alt: '',
    sizes: piece.sizes,
    quality: 90,
    loading: 'eager',
    fetchPriority: isPriority ? 'high' : 'low',
  } as const
  const { props: desktop } = getImageProps({ ...common, ...image })
  const { props: base } = getImageProps({ ...common, ...(mobileImage ?? image) })

  return (
    <div
      className={`story-picture relative flex items-center justify-center overflow-hidden bg-(--story-panel,var(--story-hover)) ${className}`}
    >
      <picture className="contents">
        {mobileImage && (
          <source
            media="(min-width: 48rem)"
            srcSet={desktop.srcSet}
            sizes={desktop.sizes}
            width={image.width}
            height={image.height}
          />
        )}
        <img {...base} alt="" className={`h-auto ${piece.className}`} />
      </picture>
    </div>
  )
}
