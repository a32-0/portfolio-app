type Props = {
  text: string
}

const STRAIGHT_STEM = /[BDEFHIKLMNPR]/

export default function DropCapParagraph({ text }: Props) {
  const letter = text.charAt(0)

  return (
    <p className="flow-root text-xl leading-7">
      <span
        className={`float-left mr-2.5 text-[6.0625rem] leading-21 font-bold text-(--story-accent) lg:text-[8.46875rem] lg:leading-28 ${STRAIGHT_STEM.test(letter) ? '-ml-[0.07em]' : ''}`}
      >
        {letter}
      </span>
      {text.slice(1).trimStart()}
    </p>
  )
}
