type Props = {
  product: string
  meta: string[]
}

export default function StoryMeta({ product, meta }: Props) {
  return (
    <div className="flex max-w-67.5 flex-col gap-2 lg:gap-3">
      <p className="text-xl leading-[1.15] font-bold text-(--story-title,var(--color-white))">
        {product}
      </p>
      <div className="text-sm leading-[1.35] text-white">
        {meta.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}
