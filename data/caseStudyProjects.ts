import type { CaseStudy } from './caseStudies/types'
import { invoiceLiverpool } from './caseStudies/invoice-liverpool'
import { connectLiverpool } from './caseStudies/connect-liverpool'
import { whatsappLiverpool } from './caseStudies/whatsapp-liverpool'
import { onkkosArchive } from './caseStudies/onkkos-archive'

export type CaseStudyProject = {
  visible: boolean
  slug: string
  title: string
  cover: string
  cardCategory: string
  cardTitle: string
  cardSummary: string
}

function fromCaseStudy(caseStudy: CaseStudy, cover: string, visible: boolean): CaseStudyProject {
  return {
    visible,
    slug: caseStudy.slug,
    title: caseStudy.product,
    cover,
    cardCategory: caseStudy.product,
    cardTitle: caseStudy.headline,
    cardSummary: caseStudy.standfirst,
  }
}

const allCaseStudyProjects: CaseStudyProject[] = [
  fromCaseStudy(invoiceLiverpool, '/images/projects/invoice-liverpool/cover.png', true),
  fromCaseStudy(connectLiverpool, '/images/projects/connect-liverpool/cover.png', true),
  fromCaseStudy(whatsappLiverpool, '/images/projects/whatsapp-liverpool/cover.png', true),
  fromCaseStudy(onkkosArchive, '/images/projects/onkkos-archive/cover.png', true),
]

export const caseStudyProjects = allCaseStudyProjects.filter((project) => project.visible)
