type Props = {
  product: string
  meta: string[]
}

export default function StoryMeta({ product, meta }: Props) {
  return (
    <div className="flex max-w-67.5 flex-col gap-2 lg:gap-3">
      <p className="text-label leading-[1.2] font-bold lg:leading-[1.15] text-(--story-title,var(--color-white))">
        {product}
      </p>
      <div className="text-metadata text-white">
        {meta.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}
