import type { CaseStudy } from './caseStudies/types'
import { connectLiverpool } from './caseStudies/connect-liverpool'
import { designAgentLiverpool } from './caseStudies/design-agent-liverpool'
import { invoiceLiverpool } from './caseStudies/invoice-liverpool'
import { onkkosArchive } from './caseStudies/onkkos-archive'
import { whatsappLiverpool } from './caseStudies/whatsapp-liverpool'
import { STORY_THEMES, type StoryTheme } from './storyThemes'

export type StoryImage = {
  src: string
  width: number
  height: number
}

export type StoryMedia = {
  kind: 'form' | 'chat' | 'wide' | 'phone' | 'component'
  image: StoryImage
  mobileImage?: StoryImage
}

export type Story = {
  slug: string
  theme: StoryTheme
  product: string
  meta: string[]
  headline: string
  hook: string
  media: StoryMedia
}

const IMAGES = '/images/projects'

function fromCaseStudy(caseStudy: CaseStudy, hook: string, media: StoryMedia): Story {
  const { slug, product, client, dateline, topics, headline } = caseStudy
  return {
    slug,
    theme: STORY_THEMES[slug],
    product,
    meta: [client, dateline, topics],
    headline,
    hook,
    media,
  }
}

export const stories: Story[] = [
  fromCaseStudy(invoiceLiverpool, 'Ten pages to fill in one form.', {
    kind: 'form',
    image: { src: `${IMAGES}/invoice-liverpool/cover-ticket.png`, width: 1440, height: 761 },
  }),
  fromCaseStudy(
    whatsappLiverpool,
    "Over 37,000 chats ended with a message the bot didn't understand.",
    {
      kind: 'chat',
      image: { src: `${IMAGES}/whatsapp-liverpool/cover-welcome.png`, width: 1560, height: 1278 },
    }
  ),
  fromCaseStudy(connectLiverpool, 'One customer case had been open for 2,006 days.', {
    kind: 'wide',
    image: { src: `${IMAGES}/connect-liverpool/cover-folio-v2.png`, width: 2593, height: 796 },
    mobileImage: {
      src: `${IMAGES}/connect-liverpool/cover-folio-mobile.png`,
      width: 1304,
      height: 420,
    },
  }),
  fromCaseStudy(onkkosArchive, 'The wiki had every answer except where to start.', {
    kind: 'phone',
    image: { src: `${IMAGES}/onkkos-archive/cover-where-to-start.png`, width: 1170, height: 2532 },
  }),
  fromCaseStudy(
    designAgentLiverpool,
    'The screens looked finished. UX had not made the decisions.',
    {
      kind: 'component',
      image: {
        src: `${IMAGES}/design-agent-liverpool/cover-component.png`,
        width: 1413,
        height: 955,
      },
    }
  ),
]

export const STORY_LABELS = {
  next: 'Next story',
}

export function getStory(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug)
}

export function getNextStory(slug: string): Story {
  const index = stories.findIndex((story) => story.slug === slug)
  return stories[(index + 1) % stories.length]
}
