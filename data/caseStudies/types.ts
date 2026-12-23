export type CaseStudyMetric = {
  value: string
  label: string
}

export type CaseStudyItem = {
  label: string
  text: string
}

export type CaseStudyImage = {
  label?: string
  src: string
  width: number
  height: number
  trimCorners?: boolean
}

export type CaseStudyNoteLine = {
  text: string
  translation?: string
}

export type CaseStudyNoteGroup = {
  heading?: string
  lines: CaseStudyNoteLine[]
  note?: string
}

export type CaseStudyFlowStep = {
  label: string
  translation?: string
  text: string
  backToPrevious?: string
}

export type CaseStudyList = {
  heading: string
  items: string[]
}

export type CaseStudyTableCell = string | { text: string; translation: string }

export type CaseStudyFigureContent =
  | { kind: 'pending' }
  | { kind: 'images'; images: CaseStudyImage[] }
  | {
      kind: 'table'
      note?: string
      columns: CaseStudyTableCell[]
      rows: CaseStudyTableCell[][]
    }
  | { kind: 'bars'; bars: { label: string; value: number }[] }
  | { kind: 'notes'; groups: CaseStudyNoteGroup[] }
  | { kind: 'flow'; steps: CaseStudyFlowStep[] }
  | { kind: 'lists'; lists: CaseStudyList[] }

export type CaseStudyFigure = {
  number: number
  title?: string
  caption: string
  content: CaseStudyFigureContent
}

export type CaseStudyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'items'; items: CaseStudyItem[] }
  | { type: 'metrics'; metrics: CaseStudyMetric[] }
  | { type: 'figure'; figure: CaseStudyFigure }
  | { type: 'quote'; text: string }

export type CaseStudySection = {
  id: string
  label: string
  title: string
  blocks: CaseStudyBlock[]
}

export type CaseStudyFootnoteLink = {
  text: string
  href: string
}

export type CaseStudy = {
  slug: string
  product: string
  client: string
  dateline: string
  topics: string
  headline: string
  standfirst: string
  opening: string[]
  summary: CaseStudyItem[]
  metrics: CaseStudyMetric[]
  sections: CaseStudySection[]
  footnote: string
  footnoteLinks?: CaseStudyFootnoteLink[]
}

export type CaseStudyLabels = {
  summary: string
  figure: string
  sectionNav: string
  sectionCount: (current: number, total: number) => string
}
