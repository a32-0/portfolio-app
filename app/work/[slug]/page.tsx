import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCaseStudy, caseStudies } from '@/data/caseStudies'
import { getStory } from '@/data/stories'
import CaseStudyPage from '@/components/CaseStudy/CaseStudyPage'
import { OG_IMAGE, OG_IMAGES, SITE_NAME } from '@/data/metadata'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cs = getCaseStudy(slug)
  if (!cs) return {}
  const url = `/work/${cs.slug}`
  return {
    title: cs.product,
    description: cs.standfirst,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title: cs.product,
      description: cs.standfirst,
      images: OG_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title: cs.product,
      description: cs.standfirst,
      images: [OG_IMAGE.url],
    },
  }
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params
  const cs = getCaseStudy(slug)
  const story = getStory(slug)
  if (!cs || !story) notFound()
  return <CaseStudyPage caseStudy={cs} story={story} />
}
