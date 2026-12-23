import { caseStudies } from '@/data/caseStudies'
import type {
  CaseStudy,
  CaseStudyBlock,
  CaseStudyFigure,
  CaseStudyTableCell,
} from '@/data/caseStudies/types'
import { aboutSection, type Paragraph } from '@/data/about'
import { hero } from '@/data/hero'
import { visualDesignItems } from '@/data/visualDesign'

export type ChatSource = { path: string; label: string }

function sectionPath(slug: string, id?: string) {
  return id ? `/work/${slug}#${id}` : `/work/${slug}`
}

export function getChatSources(): ChatSource[] {
  return caseStudies.flatMap((cs) => [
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

function cellText(cell: CaseStudyTableCell) {
  return typeof cell === 'string' ? cell : cell.text
}

function figureText(figure: CaseStudyFigure): string[] {
  const title = figure.title ? `, "${figure.title}"` : ''
  const lines = [`Figure ${figure.number}${title}: ${figure.caption}`]
  const { content } = figure
  if (content.kind === 'pending') return lines
  if (content.kind === 'images') {
    content.images.forEach((image) => lines.push(`- Image${image.label ? `: ${image.label}` : ''}`))
  } else if (content.kind === 'table') {
    content.rows.forEach((row) =>
      lines.push(
        row.length === 1
          ? `- ${cellText(row[0])}`
          : `- ${row.map((cell, i) => `${cellText(content.columns[i])}: ${cellText(cell)}`).join('; ')}`
      )
    )
  } else if (content.kind === 'bars') {
    content.bars.forEach((bar) => lines.push(`- ${bar.label}: ${bar.value}`))
  } else if (content.kind === 'flow') {
    content.steps.forEach((step, i) => {
      lines.push(`- ${step.label}: ${step.text}`)
      if (step.backToPrevious) {
        lines.push(`- ${step.label} back to ${content.steps[i - 1].label}: ${step.backToPrevious}`)
      }
    })
  } else if (content.kind === 'lists') {
    content.lists.forEach((list) => {
      lines.push(`- ${list.heading}`)
      list.items.forEach((item) => lines.push(`  - ${item}`))
    })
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
    hero.greeting,
    `Headline: ${hero.headline}`,
    hero.intro,
    'Work timeline. The dates are his time at each company, not in the role shown, which is his current or last one there. For when he held each role, use Work experience in PROFILE:',
    ...hero.timeline.map((entry) => `- ${entry.company}, ${entry.dates}. Role: ${entry.role}`),
    '',
    '## About page',
    '',
    aboutSection.greeting,
    aboutSection.headline,
    ...aboutSection.columns.flat().map(paragraphText),
    '',
    '## Case studies',
    '',
    'These are the full case studies published on the site, written by Armando in the first person. Each section has a Source path.',
    '',
    caseStudies.map(caseStudyText).join('\n\n'),
    '',
    '## Visual Design archive (titles only)',
    '',
    'Not on display on the site right now. Each piece is only a title and a cover image, with no written detail. Some titles share a name with a case study (Connect, Invoicing): the archive entry is only its visual piece.',
    ...visualDesignItems.map((item) => `- ${item.title}`),
  ].join('\n')
}
