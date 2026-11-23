export { invoiceLiverpool } from './invoice-liverpool'
export { connectLiverpool } from './connect-liverpool'
export { whatsappLiverpool } from './whatsapp-liverpool'
export { onkkosArchive } from './onkkos-archive'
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
  CaseStudyLabels,
} from './types'

import { invoiceLiverpool } from './invoice-liverpool'
import { connectLiverpool } from './connect-liverpool'
import { whatsappLiverpool } from './whatsapp-liverpool'
import { onkkosArchive } from './onkkos-archive'

export const caseStudies = [invoiceLiverpool, connectLiverpool, whatsappLiverpool, onkkosArchive]

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug) ?? null
}
