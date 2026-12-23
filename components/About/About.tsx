import Image from 'next/image'
import Container from '@/components/Container'
import { aboutSection, type Paragraph } from '@/data/about'

function ParagraphText({ paragraph }: { paragraph: Paragraph }) {
  if (typeof paragraph === 'string') return paragraph
  return paragraph.map((node) =>
    typeof node === 'string' ? (
      node
    ) : (
      <a
        key={node.href}
        href={node.href}
        target="_blank"
        rel="noreferrer"
        className="text-black underline underline-offset-2 hover:text-primary"
      >
        {node.text}
      </a>
    )
  )
}

export default function About() {
  return (
    <section className="bg-white pt-18 lg:pt-20">
      <Container className="flex flex-col gap-6 py-12 md:py-18 lg:py-25">
        <p className="text-base text-neutral-46 md:text-xl md:leading-[1.3] lg:text-2xl lg:leading-[1.3]">
          {aboutSection.greeting}
        </p>
        <h1 className="text-display-xl leading-[1.06] font-medium tracking-[-0.03em] text-black">
          {aboutSection.headline}
        </h1>
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-5 md:pt-4 lg:grid-cols-[20rem_1fr] lg:gap-10 lg:pt-10">
          <Image
            {...aboutSection.portrait}
            alt={aboutSection.portrait.alt}
            preload
            sizes="(min-width: 64rem) 20rem, (min-width: 48rem) 50vw, 100vw"
            className="h-auto w-full"
          />
          <div className="grid gap-4 text-base leading-[1.45] text-neutral-20 lg:grid-cols-2 lg:gap-10 lg:text-body lg:leading-[1.45]">
            {aboutSection.columns.map((paragraphs, column) => (
              <div key={column} className="flex flex-col gap-4">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    <ParagraphText paragraph={paragraph} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
