import type { CaseStudyLabels } from './types'

export const CASE_STUDY_LABELS: CaseStudyLabels = {
  summary: 'TL;DR',
  figure: 'Fig.',
  sectionNav: 'Story sections',
  sectionCount: (current, total) => `${current} of ${total}`,
}
