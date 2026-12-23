import Container from '@/components/Container'
import StoryIndex from '@/components/Story/StoryIndex'
import Button from '@/components/ui/Button'
import { notFoundContent } from '@/data/notFound'

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-white pt-18 lg:pt-20">
      <Container className="flex flex-1 flex-col items-start gap-6 py-12 md:py-18 lg:py-32">
        <p className="text-base leading-[1.2] text-neutral-46 lg:text-xl lg:leading-[1.2]">
          {notFoundContent.eyebrow}
        </p>
        <h1 className="text-display-home font-medium text-black">
          {notFoundContent.title.map((line) => (
            <span key={line} className="lg:block">
              {line}{' '}
            </span>
          ))}
        </h1>
        <Button href="/">{notFoundContent.cta}</Button>
      </Container>
      <StoryIndex />
    </main>
  )
}
