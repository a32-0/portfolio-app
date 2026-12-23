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

export type StoryMedia =
  | { kind: 'overlap'; back: StoryImage; front: StoryImage }
  | { kind: 'cover'; image: StoryImage }
  | { kind: 'panel'; image: StoryImage }
  | { kind: 'phones'; images: StoryImage[] }
  | { kind: 'card'; image: StoryImage }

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
    kind: 'overlap',
    back: { src: `${IMAGES}/invoice-liverpool/home-desktop.png`, width: 2000, height: 1359 },
    front: { src: `${IMAGES}/invoice-liverpool/fig-4-review.png`, width: 680, height: 1200 },
  }),
  fromCaseStudy(
    whatsappLiverpool,
    "Over 37,000 chats ended with a message the bot didn't understand.",
    {
      kind: 'cover',
      image: { src: `${IMAGES}/whatsapp-liverpool/cover.png`, width: 1020, height: 1019 },
    }
  ),
  fromCaseStudy(connectLiverpool, 'One customer case had been open for 2,006 days.', {
    kind: 'panel',
    image: { src: `${IMAGES}/connect-liverpool/fig-2-open-folio.png`, width: 1144, height: 774 },
  }),
  fromCaseStudy(onkkosArchive, '“Ew, AI. Not letting it anywhere near my account.”', {
    kind: 'phones',
    images: ['where-to-start', 'whats-new', 'step-by-step'].map((name) => ({
      src: `${IMAGES}/onkkos-archive/${name}.png`,
      width: 390,
      height: 844,
    })),
  }),
  fromCaseStudy(
    designAgentLiverpool,
    'We used the same AI. The difference was whose judgment it followed.',
    {
      kind: 'card',
      image: { src: `${IMAGES}/design-agent-liverpool/home-agent.png`, width: 786, height: 1144 },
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
