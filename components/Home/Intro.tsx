import Container from '@/components/Container'
import { hero } from '@/data/hero'

export default function Intro() {
  return (
    <section className="bg-white pt-18 lg:pt-20">
      <Container className="flex flex-col gap-6 py-12 md:py-18 lg:py-25">
        <p className="text-base leading-[1.2] text-neutral-46 md:text-xl md:leading-[1.2] lg:text-2xl lg:leading-[1.3]">
          {hero.greeting}
        </p>
        <h1 className="text-display-home font-medium text-black">{hero.headline}</h1>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-5 lg:pt-10">
          <p className="text-base leading-[1.45] text-neutral-20 lg:text-body lg:leading-[1.4]">
            {hero.intro}
          </p>
          <ul role="list">
            {hero.timeline.map(({ company, role, dates }) => (
              <li
                key={company}
                className="grid gap-x-4 gap-y-1 border-t border-neutral-86 py-2.5 text-sm leading-[1.2] text-neutral-46 lg:leading-[1.4] xl:grid-cols-[220fr_228fr_110fr]"
              >
                <span className="font-semibold text-black lg:font-medium">{company}</span>
                <span>
                  {role}
                  <span className="xl:hidden">, {dates}</span>
                </span>
                <span className="hidden text-right xl:block">{dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
