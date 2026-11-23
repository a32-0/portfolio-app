import { caseStudies } from '@/data/caseStudies'
import type { CaseStudy, CaseStudyBlock, CaseStudyFigure } from '@/data/caseStudies/types'
import { caseStudyProjects } from '@/data/caseStudyProjects'
import { aboutSection, type Paragraph } from '@/data/about'
import { hero } from '@/data/hero'
import { visualDesignItems } from '@/data/visualDesign'

export type ChatSource = { path: string; label: string }

function visibleCaseStudies(): CaseStudy[] {
  const visible = new Set(caseStudyProjects.map((p) => p.slug))
  return caseStudies.filter((cs) => visible.has(cs.slug))
}

function sectionPath(slug: string, id?: string) {
  return id ? `/work/${slug}#${id}` : `/work/${slug}`
}

export function getChatSources(): ChatSource[] {
  return visibleCaseStudies().flatMap((cs) => [
    { path: sectionPath(cs.slug), label: cs.product },
    ...cs.sections.map((s) => ({
      path: sectionPath(cs.slug, s.id),
      label: `${cs.product} · ${s.label}`,
    })),
  ])
}

function paragraphText(paragraph: Paragraph) {
  return typeof paragraph === 'string'
    ? paragraph
    : paragraph.map((part) => (typeof part === 'string' ? part : part.text)).join('')
}

function figureText(figure: CaseStudyFigure): string[] {
  const lines = [`Figure ${figure.number}, "${figure.title}": ${figure.caption}`]
  const { content } = figure
  if (content.kind === 'images') {
    content.images.forEach((image) => lines.push(`- Image${image.label ? `: ${image.label}` : ''}`))
  } else if (content.kind === 'table') {
    content.rows.forEach((row) =>
      lines.push(`- ${row.map((cell, i) => `${content.columns[i]}: ${cell}`).join('; ')}`)
    )
  } else if (content.kind === 'bars') {
    content.bars.forEach((bar) => lines.push(`- ${bar.label}: ${bar.value}`))
  } else {
    content.groups.forEach((group) => {
      if (group.heading) lines.push(`- ${group.heading}`)
      group.lines.forEach((line) =>
        lines.push(
          `  - ${line.text.replace(/\n+/g, ' ')}${line.translation ? ` (English: ${line.translation})` : ''}`
        )
      )
      if (group.note) lines.push(`  - ${group.note}`)
    })
  }
  return lines
}

function blockText(block: CaseStudyBlock): string[] {
  switch (block.type) {
    case 'paragraph':
      return [block.text]
    case 'items':
      return block.items.map((item) => `- ${item.label}: ${item.text}`)
    case 'metrics':
      return block.metrics.map((m) => `- ${m.value}: ${m.label}`)
    case 'figure':
      return figureText(block.figure)
    case 'quote':
      return [`Pull quote: ${block.text}`]
  }
}

function caseStudyText(cs: CaseStudy): string {
  const lines = [
    `### ${cs.product} (${cs.client}, ${cs.dateline})`,
    `Page: ${sectionPath(cs.slug)}`,
    `Topics: ${cs.topics}`,
    `Headline: ${cs.headline}`,
    `Standfirst: ${cs.standfirst}`,
    '',
    ...cs.opening,
    '',
    'The short version:',
    ...cs.summary.map((item) => `- ${item.label}: ${item.text}`),
    ...cs.metrics.map((m) => `- ${m.value}: ${m.label}`),
  ]
  cs.sections.forEach((section) => {
    lines.push(
      '',
      `#### ${section.label}: ${section.title}`,
      `Source: ${sectionPath(cs.slug, section.id)}`
    )
    section.blocks.forEach((block) => lines.push(...blockText(block)))
  })
  lines.push('', `Sources cited on the page: ${cs.footnote}`)
  return lines.join('\n')
}

export function getSiteContent(): string {
  return [
    '## Home page',
    '',
    `Headline: ${hero.title.serif}${hero.title.sans}`,
    `Subtitle: ${hero.subtitle}`,
    '',
    '## About page',
    '',
    ...aboutSection.body.map(paragraphText),
    '',
    '## Case studies',
    '',
    'These are the full case studies published on the site, written by Armando in the first person. Each section has a Source path.',
    '',
    visibleCaseStudies().map(caseStudyText).join('\n\n'),
    '',
    '## Visual Design archive (titles only)',
    '',
    'Shown on the site as a title and a cover image, with no written detail. Some titles share a name with a case study (Connect, Invoicing): the archive entry is only its visual piece.',
    ...visualDesignItems.map((item) => `- ${item.title}`),
  ].join('\n')
}
