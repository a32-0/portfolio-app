import Image from 'next/image'
import { CASE_STUDY_LABELS } from '@/data/caseStudies/labels'
import type { CaseStudyFigure as Figure, CaseStudyImage } from '@/data/caseStudies/types'

type Props = {
  figure: Figure
}

function FigureImage({
  image,
  count,
  fallbackAlt,
}: {
  image: CaseStudyImage
  count: number
  fallbackAlt: string
}) {
  return (
    <div className="flex flex-col gap-2">
      {image.label && <p className="text-sm text-tertiary">{image.label}</p>}
      <Image
        src={image.src}
        alt={image.label ?? fallbackAlt}
        width={image.width}
        height={image.height}
        sizes={count > 1 ? '(max-width: 768px) 100vw, 40vw' : '(max-width: 768px) 100vw, 932px'}
        quality={90}
        className="h-auto w-full"
      />
    </div>
  )
}

function FigureContent({ figure }: Props) {
  const { content } = figure

  if (content.kind === 'images') {
    return (
      <div
        className="grid items-start gap-4 md:gap-6"
        style={{ gridTemplateColumns: `repeat(${content.images.length}, minmax(0, 1fr))` }}
      >
        {content.images.map((image) => (
          <FigureImage
            key={image.src}
            image={image}
            count={content.images.length}
            fallbackAlt={figure.title}
          />
        ))}
      </div>
    )
  }

  if (content.kind === 'table') {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-secondary">
              {content.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="py-3 pr-6 text-sm font-medium text-tertiary"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.rows.map((row) => (
              <tr key={row[0]} className="border-b border-secondary">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-3 pr-6 font-medium text-black">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="py-3 pr-6 text-black">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (content.kind === 'bars') {
    const max = Math.max(...content.bars.map((bar) => bar.value))
    return (
      <ul className="space-y-4" role="list">
        {content.bars.map((bar) => (
          <li key={bar.label} className="grid grid-cols-[minmax(0,10rem)_1fr] items-center gap-4">
            <span className="text-black">{bar.label}</span>
            <span className="flex items-center gap-3">
              <span
                aria-hidden
                className="h-3 bg-primary"
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
              <span className="font-medium text-black">{bar.value}</span>
            </span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {content.groups.map((group) => (
        <div key={group.lines[0].text} className="space-y-4">
          {group.heading && <p className="text-sm font-medium text-tertiary">{group.heading}</p>}
          {group.lines.map((line) => (
            <div key={line.text}>
              <p className="whitespace-pre-line text-black">{line.text}</p>
              {line.translation && <p className="mt-1 text-sm text-tertiary">{line.translation}</p>}
            </div>
          ))}
          {group.note && <p className="text-sm text-tertiary">{group.note}</p>}
        </div>
      ))}
    </div>
  )
}

export default function CaseStudyFigure({ figure }: Props) {
  return (
    <figure className="my-10">
      <div className="rounded-xl bg-quaternary/40 p-6 outline-1 -outline-offset-1 outline-secondary">
        <p className="mb-6 text-sm font-medium text-black">{figure.title}</p>
        <FigureContent figure={figure} />
      </div>
      <figcaption className="mt-3 text-sm text-tertiary">
        <span className="font-bold text-black">
          {CASE_STUDY_LABELS.figure} {figure.number}
        </span>{' '}
        {figure.caption}
      </figcaption>
    </figure>
  )
}
