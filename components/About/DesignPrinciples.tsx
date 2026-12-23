import Container from '@/components/Container'
import { designPrinciples } from '@/data/designPrinciples'

export default function DesignPrinciples() {
  return (
    <section id="design-principles" className="scroll-mt-18 bg-black text-white lg:scroll-mt-20">
      <Container className="flex flex-col gap-8 py-12 md:py-18 lg:gap-16 lg:py-25">
        <h2 className="text-display-story font-medium">{designPrinciples.heading}</h2>
        <ol role="list">
          {designPrinciples.principles.map(({ id, title, description }) => (
            <li
              key={id}
              className="grid gap-2 border-t border-white/25 py-6 lg:grid-cols-2 lg:gap-5 lg:py-8"
            >
              <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-5">
                <span className="shrink-0 text-sm leading-[1.4] font-medium text-neutral-86 lg:w-15">
                  {id}
                </span>
                <h3 className="text-display-sm font-medium tracking-[-0.01em]">{title}</h3>
              </div>
              <p className="text-base leading-[1.45] whitespace-pre-line text-neutral-86 lg:text-body lg:leading-[1.45]">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
