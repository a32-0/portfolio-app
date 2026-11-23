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

export type CaseStudyFigureContent =
  | { kind: 'images'; images: CaseStudyImage[] }
  | { kind: 'table'; columns: string[]; rows: string[][] }
  | { kind: 'bars'; bars: { label: string; value: number }[] }
  | { kind: 'notes'; groups: CaseStudyNoteGroup[] }

export type CaseStudyFigure = {
  number: number
  title: string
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

export type CaseStudy = {
  slug: string
  number: string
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
}

export type CaseStudyLabels = {
  summary: string
  figure: string
}
