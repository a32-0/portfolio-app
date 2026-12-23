import Container from '@/components/Container'
import { hero } from '@/data/hero'

export default function Intro() {
  return (
    <section className="bg-white pt-18">
      <Container className="flex flex-col gap-6 py-12 md:py-18 lg:py-25">
        <p className="text-base text-neutral-46 md:text-xl lg:text-2xl">{hero.greeting}</p>
        <h1 className="text-display-home font-medium text-black">{hero.headline}</h1>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-5 lg:pt-10">
          <p className="text-base leading-[1.45] text-neutral-20 lg:text-[1.0625rem] lg:leading-[1.4]">
            {hero.intro}
          </p>
          <ul role="list">
            {hero.timeline.map(({ role, company, dates }) => (
              <li
                key={`${role}-${dates}`}
                className="grid gap-x-4 gap-y-1 border-t border-neutral-86 py-2.5 text-sm leading-[1.4] text-neutral-46 md:grid-cols-[220fr_228fr_110fr]"
              >
                <span className="font-medium text-black">{role}</span>
                <span>{company}</span>
                <span>{dates}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
