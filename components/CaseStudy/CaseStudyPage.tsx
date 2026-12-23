import type { CaseStudy, CaseStudyBlock, CaseStudyMetric } from '@/data/caseStudies/types'
import { CASE_STUDY_LABELS } from '@/data/caseStudies/labels'
import { getNextStory, STORY_LABELS, type Story } from '@/data/stories'
import { STORY_THEME_CLASS } from '@/data/storyThemes'
import Container from '@/components/Container'
import StoryBlock from '@/components/Story/StoryBlock'
import CaseStudyFigure from './CaseStudyFigure'
import DropCapParagraph from './DropCapParagraph'
import SectionNav from './SectionNav'
import StoryHeader from './StoryHeader'

type Props = {
  caseStudy: CaseStudy
  story: Story
}

const SUMMARY_ID = 'tldr'
const INK = 'text-(--story-ink,var(--color-black))'
const BODY = 'text-[1.0625rem] leading-[1.4] text-(--story-body,var(--color-neutral-20))'
const ANCHOR = 'scroll-mt-36 lg:scroll-mt-24'

function Metrics({ metrics }: { metrics: CaseStudyMetric[] }) {
  return (
    <dl className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col-reverse justify-end gap-1.5">
          <dt className="text-base leading-[1.4] text-(--story-body,var(--color-neutral-20))">
            {metric.label}
          </dt>
          <dd className="bg-highlight-main text-[2rem] leading-[1.1] font-medium text-black">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className={BODY}>{block.text}</p>
    case 'items':
      return (
        <dl className="flex flex-col gap-4">
          {block.items.map((item) => (
            <div key={item.label} className={`flex flex-col gap-1.5 ${BODY}`}>
              <dt className="font-bold text-(--story-accent)">{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      )
    case 'metrics':
      return <Metrics metrics={block.metrics} />
    case 'figure':
      return <CaseStudyFigure figure={block.figure} />
    case 'quote':
      return (
        <blockquote className="bg-highlight-main text-xl leading-[1.4] font-medium text-black">
          {block.text}
        </blockquote>
      )
  }
}

export default function CaseStudyPage({ caseStudy, story }: Props) {
  const { slug, standfirst, opening, summary, metrics, sections, footnote } = caseStudy
  const navItems = [
    { id: SUMMARY_ID, label: CASE_STUDY_LABELS.summary },
    ...sections.map(({ id, label }) => ({ id, label })),
  ]

  return (
    <main
      className={`bg-(--story-page,var(--color-white)) ${INK} ${STORY_THEME_CLASS[story.theme]}`}
    >
      <article>
        <StoryHeader story={story} standfirst={standfirst} />

        <Container className="lg:grid lg:grid-cols-[270fr_910fr] lg:gap-x-5 lg:pt-4">
          <SectionNav items={navItems} />

          <div className="flex max-w-155 flex-col gap-8 py-10 lg:py-0">
            {opening.map((text, index) =>
              index === opening.length - 1 ? (
                <DropCapParagraph key={text} text={text} />
              ) : (
                <p key={text} className="text-xl leading-[1.4]">
                  {text}
                </p>
              )
            )}

            <section id={SUMMARY_ID} className={`flex flex-col gap-3 ${ANCHOR}`}>
              <h2 className="text-xl leading-[1.15] font-bold text-(--story-accent)">
                {CASE_STUDY_LABELS.summary}
              </h2>
              <Block block={{ type: 'items', items: summary }} />
              {metrics.length > 0 && <Metrics metrics={metrics} />}
            </section>

            {sections.map((section) => (
              <section key={section.id} id={section.id} className={`flex flex-col gap-4 ${ANCHOR}`}>
                <div className="flex flex-col gap-1.5">
                  <p className="text-xl leading-[1.15] font-bold">{section.label}</p>
                  <h2 className="text-[2.125rem] leading-[1.15] font-medium">{section.title}</h2>
                </div>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </section>
            ))}

            <p className="text-xs leading-[1.3] text-(--story-muted,var(--color-neutral-46))">
              {footnote}
            </p>
          </div>
        </Container>
      </article>

      <Container className="pt-6 pb-6 lg:pt-40 lg:pb-8">
        <p className="text-xl font-bold lg:text-4xl">{STORY_LABELS.next}</p>
      </Container>
      <StoryBlock story={getNextStory(slug)} />
    </main>
  )
}
