import FigmaActivity from '@/components/Home/FigmaActivity'
import Intro from '@/components/Home/Intro'
import StoryBlock from '@/components/Story/StoryBlock'
import StoryFolder from '@/components/Story/StoryFolder'
import { stories } from '@/data/stories'

export default function Home() {
  return (
    <main className="flex flex-col">
      <Intro />
      <StoryFolder
        id="work"
        items={stories.map((story) => ({
          slug: story.slug,
          theme: story.theme,
          product: story.product,
          hook: story.hook,
          cover: <StoryBlock story={story} />,
        }))}
      />
      <FigmaActivity />
    </main>
  )
}
