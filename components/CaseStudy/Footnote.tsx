import { ANALYTICS_EVENTS } from '@/data/analytics'
import type { CaseStudyFootnoteLink } from '@/data/caseStudies/types'

type Props = {
  text: string
  links?: CaseStudyFootnoteLink[]
}

export default function Footnote({ text, links = [] }: Props) {
  const parts = links.reduce<(string | CaseStudyFootnoteLink)[]>(
    (nodes, link) =>
      nodes.flatMap((node) => {
        if (typeof node !== 'string' || !node.includes(link.text)) return [node]
        const start = node.indexOf(link.text)
        return [node.slice(0, start), link, node.slice(start + link.text.length)]
      }),
    [text]
  )

  return (
    <p className="text-caption wrap-break-word text-(--story-muted,var(--color-neutral-46))">
      {parts.map((part) =>
        typeof part === 'string' ? (
          part
        ) : (
          <a
            key={part.href}
            href={part.href}
            data-umami-event={ANALYTICS_EVENTS.caseSource}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-(--story-accent)"
          >
            {part.text}
          </a>
        )
      )}
    </p>
  )
}
