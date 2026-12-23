export { invoiceLiverpool } from './invoice-liverpool'
export { whatsappLiverpool } from './whatsapp-liverpool'
export { connectLiverpool } from './connect-liverpool'
export { onkkosArchive } from './onkkos-archive'
export { designAgentLiverpool } from './design-agent-liverpool'
export { CASE_STUDY_LABELS } from './labels'
export type {
  CaseStudy,
  CaseStudySection,
  CaseStudyBlock,
  CaseStudyFigure,
  CaseStudyFigureContent,
  CaseStudyImage,
  CaseStudyItem,
  CaseStudyMetric,
  CaseStudyNoteGroup,
  CaseStudyTableCell,
  CaseStudyLabels,
} from './types'

import { invoiceLiverpool } from './invoice-liverpool'
import { connectLiverpool } from './connect-liverpool'
import { whatsappLiverpool } from './whatsapp-liverpool'
import { onkkosArchive } from './onkkos-archive'
import { designAgentLiverpool } from './design-agent-liverpool'

export const caseStudies = [
  invoiceLiverpool,
  whatsappLiverpool,
  connectLiverpool,
  onkkosArchive,
  designAgentLiverpool,
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug) ?? null
}
