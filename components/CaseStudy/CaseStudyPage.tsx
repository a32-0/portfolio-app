import type { CaseStudy, CaseStudyBlock, CaseStudyMetric } from '@/data/caseStudies/types'
import { CASE_STUDY_LABELS } from '@/data/caseStudies/labels'
import { caseStudyProjects } from '@/data/caseStudyProjects'
import Container from '@/components/Container'
import Button from '@/components/ui/Button'
import CaseStudyFigure from './CaseStudyFigure'
import NextCaseStudyCard from './NextCaseStudyCard'
import SectionNav from './SectionNav'

type Props = {
  caseStudy: CaseStudy
}

function Metrics({ metrics }: { metrics: CaseStudyMetric[] }) {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label}>
          <p className="mb-1 font-sans text-display-md font-bold text-primary">{m.value}</p>
          <p className="text-tertiary">{m.label}</p>
        </div>
      ))}
    </div>
  )
}

function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="text-lg text-black">{block.text}</p>
    case 'items':
      return (
        <dl className="space-y-6">
          {block.items.map((item) => (
            <div key={item.label}>
              <dt className="mb-1 text-lg font-semibold text-black">{item.label}</dt>
              <dd className="text-lg text-black">{item.text}</dd>
            </div>
          ))}
        </dl>
      )
    case 'metrics':
      return (
        <div className="py-4">
          <Metrics metrics={block.metrics} />
        </div>
      )
    case 'figure':
      return <CaseStudyFigure figure={block.figure} />
    case 'quote':
      return (
        <blockquote className="my-10 border-l-[3px] border-primary pl-6 font-serif text-display-sm font-medium italic text-black">
          {block.text}
        </blockquote>
      )
  }
}

export default function CaseStudyPage({ caseStudy }: Props) {
  const {
    slug,
    number,
    product,
    client,
    dateline,
    topics,
    headline,
    standfirst,
    opening,
    summary,
    metrics,
    sections,
    footnote,
  } = caseStudy

  const navItems = sections.map((s) => ({ id: s.id, label: s.label }))
  const currentIndex = caseStudyProjects.findIndex((p) => p.slug === slug)
  const nextProject = caseStudyProjects[(currentIndex + 1) % caseStudyProjects.length]

  return (
    <div className="bg-white pb-16 md:pb-32">
      <Container className="pt-24">
        <div className="mb-8 md:mb-12">
          <Button href="/#work">← Back</Button>
        </div>

        <div className="mb-10 md:mb-16">
          <div className="mb-4 text-tertiary">
            <p>{number}</p>
            <p className="font-medium text-black">{product}</p>
            <p>{client}</p>
            <p>{dateline}</p>
            <p>{topics}</p>
          </div>
          <h1 className="mb-4 font-serif text-display-lg italic text-black">{headline}</h1>
          <p className="text-xl text-tertiary">{standfirst}</p>
        </div>

        <div className="mb-10 md:mb-16 space-y-5 border-t border-secondary pt-12">
          {opening.map((p, i) => (
            <p key={i} className="text-lg tracking-normal text-black">
              {p}
            </p>
          ))}
        </div>

        <div className="mb-12 md:mb-20 border-t border-secondary pt-12">
          <p className="mb-6 text-xl font-bold text-black">{CASE_STUDY_LABELS.summary}</p>
          <dl className="grid gap-6 md:grid-cols-2">
            {summary.map((item) => (
              <div key={item.label}>
                <dt className="mb-1 font-semibold text-black">{item.label}</dt>
                <dd className="text-black">{item.text}</dd>
              </div>
            ))}
          </dl>
          {metrics.length > 0 && (
            <div className="mt-12">
              <Metrics metrics={metrics} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[220px_1fr]">
          <aside className="hidden md:block">
            <div className="sticky top-32">
              <SectionNav items={navItems} />
            </div>
          </aside>

          <div className="space-y-16 md:space-y-24">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-32">
                <h2 className="mb-8 font-serif text-display-md italic text-black">
                  {section.title}
                </h2>
                <div className="space-y-5">
                  {section.blocks.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <p className="border-t border-secondary pt-8 text-sm text-tertiary">{footnote}</p>
          </div>
        </div>

        {nextProject && (
          <div className="mt-16 pt-10 md:mt-32 md:pt-16 border-t border-secondary">
            <p className="mb-8 text-xl font-serif italic font-medium text-tertiary">
              Next case study
            </p>
            <NextCaseStudyCard project={nextProject} />
          </div>
        )}
      </Container>
    </div>
  )
}
