import Image from 'next/image'
import { CASE_STUDY_LABELS } from '@/data/caseStudies/labels'
import type {
  CaseStudyFigure as Figure,
  CaseStudyFigureContent,
  CaseStudyImage,
  CaseStudyNoteGroup,
  CaseStudyTableCell,
} from '@/data/caseStudies/types'

type Props = {
  figure: Figure
}

type ContentOf<K extends CaseStudyFigureContent['kind']> = Extract<
  CaseStudyFigureContent,
  { kind: K }
>

const NOTE = 'text-xs leading-[1.3] text-tertiary'

function FigureImages({ images, alt }: { images: CaseStudyImage[]; alt: string }) {
  return (
    <div
      className="grid items-start gap-3 md:gap-6"
      style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}
    >
      {images.map((image) => (
        <div key={image.src} className="flex flex-col gap-2">
          {image.label && <p className={NOTE}>{image.label}</p>}
          <Image
            src={image.src}
            alt={image.label ? `${image.label}. ${alt}` : alt}
            width={image.width}
            height={image.height}
            sizes={
              images.length > 1
                ? '(max-width: 1024px) 50vw, 286px'
                : '(max-width: 1024px) 100vw, 572px'
            }
            quality={90}
            className="h-auto w-full rounded-xl"
          />
        </div>
      ))}
    </div>
  )
}

function Cell({ cell }: { cell: CaseStudyTableCell }) {
  if (typeof cell === 'string') return cell
  return (
    <>
      {cell.text} <span className="text-xs font-normal text-tertiary">{cell.translation}</span>
    </>
  )
}

function FigureTable({ content }: { content: ContentOf<'table'> }) {
  return (
    <div
      className="overflow-x-auto rounded-[10px] bg-white p-4"
      tabIndex={0}
      role="group"
      aria-label="Table, scrolls sideways"
    >
      {content.note && <p className={`mb-2 ${NOTE}`}>{content.note}</p>}
      <table className="w-full min-w-135 border-collapse text-left text-[0.9375rem] leading-[1.35] text-black">
        <thead>
          <tr className="border-b border-black/10 align-bottom text-xs text-tertiary">
            {content.columns.map((column, index) => (
              <th key={index} scope="col" className="py-2.5 pr-4 font-medium">
                <Cell cell={column} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {content.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-black/10">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={index}
                    scope={row.length === 1 ? 'colgroup' : 'row'}
                    colSpan={row.length === 1 ? content.columns.length : undefined}
                    className={`pr-4 ${row.length === 1 ? 'pt-4 pb-1.5 font-semibold' : 'py-2.5 font-normal'}`}
                  >
                    <Cell cell={cell} />
                  </th>
                ) : (
                  <td
                    key={index}
                    className={`py-2.5 pr-4 ${cell === '0' ? 'text-neutral-46' : ''}`}
                  >
                    <Cell cell={cell} />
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

function FigureBars({ content }: { content: ContentOf<'bars'> }) {
  const max = Math.max(...content.bars.map((bar) => bar.value))
  return (
    <ul className="flex flex-col gap-2.5 rounded-[10px] bg-white p-5" role="list">
      {content.bars.map((bar) => (
        <li
          key={bar.label}
          className="grid grid-cols-[7rem_1fr] items-center gap-3 text-[0.9375rem] leading-[1.35] text-black sm:grid-cols-[9.375rem_1fr]"
        >
          <span>{bar.label}</span>
          <span className="flex items-center gap-3 pr-14">
            <span
              aria-hidden="true"
              className="h-4.5 shrink-0 rounded-sm bg-(--story-figure-accent,var(--story-accent))"
              style={{
                width: `${(bar.value / max) * 100}%`,
                opacity: bar.value === max ? 1 : 0.85,
              }}
            />
            <span className="font-medium">{bar.value}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function NoteCard({ group }: { group: CaseStudyNoteGroup }) {
  return (
    <div className="flex flex-col gap-1 rounded-[10px] bg-white p-4">
      {group.heading && (
        <p className="text-xs leading-[1.3] font-medium text-tertiary">{group.heading}</p>
      )}
      {group.lines.map((line) => (
        <div key={line.text} className="flex flex-col gap-1">
          <p className="text-[0.9375rem] leading-[1.35] whitespace-pre-line text-black">
            {line.text}
          </p>
          {line.translation && <p className={NOTE}>{line.translation}</p>}
        </div>
      ))}
      {group.note && <p className={NOTE}>{group.note}</p>}
    </div>
  )
}

function FigureFlow({ content }: { content: ContentOf<'flow'> }) {
  return (
    <ol className="flex flex-col gap-2 text-[0.9375rem] leading-[1.35] text-black" role="list">
      {content.steps.map((step, index) => (
        <li key={step.label} className="flex flex-col gap-2">
          {index > 0 && (
            <div className="flex items-center gap-6 px-4">
              <span aria-hidden="true">↓</span>
              {step.backToPrevious && (
                <span className="flex items-center gap-2 text-xs font-medium">
                  <span aria-hidden="true" className="text-[0.9375rem]">
                    ↑
                  </span>
                  {step.backToPrevious}
                </span>
              )}
            </div>
          )}
          <div className="flex flex-col gap-1 rounded-[10px] bg-white p-4">
            <p className="font-semibold">
              {step.label}
              {step.translation && (
                <span className="text-xs font-normal text-tertiary"> ({step.translation})</span>
              )}
            </p>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function FigureLists({ content }: { content: ContentOf<'lists'> }) {
  return (
    <div className="grid gap-3 text-[0.9375rem] leading-[1.35] text-black sm:grid-cols-2">
      {content.lists.map((list) => (
        <div key={list.heading} className="flex flex-col gap-3 rounded-[10px] bg-white p-4">
          <p className="font-semibold">{list.heading}</p>
          <ul className="flex list-disc flex-col gap-2 pl-4.5 marker:text-(--story-figure-accent,var(--story-accent))">
            {list.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function FigureContent({ figure }: Props) {
  const { content } = figure
  switch (content.kind) {
    case 'images':
      return <FigureImages images={content.images} alt={figure.caption} />
    case 'table':
      return <FigureTable content={content} />
    case 'bars':
      return <FigureBars content={content} />
    case 'notes':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {content.groups.map((group) => (
            <NoteCard key={group.lines[0].text} group={group} />
          ))}
        </div>
      )
    case 'flow':
      return <FigureFlow content={content} />
    case 'lists':
      return <FigureLists content={content} />
    case 'pending':
      return null
  }
}

export default function CaseStudyFigure({ figure }: Props) {
  const isPending = figure.content.kind === 'pending'

  return (
    <figure className="flex flex-col gap-1.5">
      {isPending ? (
        <div className="aspect-31/27 w-full bg-neutral-86" />
      ) : (
        <div className="flex flex-col gap-4 rounded-2xl bg-quaternary p-4 sm:p-6">
          {figure.title && (
            <p className="text-xs leading-[1.3] font-medium text-tertiary">{figure.title}</p>
          )}
          <FigureContent figure={figure} />
        </div>
      )}
      <figcaption className="text-xs leading-[1.3] text-(--story-body,var(--color-neutral-20))">
        <span className="font-bold">
          {CASE_STUDY_LABELS.figure} {figure.number}
        </span>{' '}
        {figure.caption}
      </figcaption>
    </figure>
  )
}
