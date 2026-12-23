export type TimelineEntry = {
  role: string
  company: string
  dates: string
}

export type HeroData = {
  greeting: string
  headline: string
  intro: string
  timeline: TimelineEntry[]
}

export const hero: HeroData = {
  greeting: "Hi, I'm Armando, a Senior Product Designer.",
  headline: 'I design internal tools and conversational products, down to the rules they run on.',
  intro:
    "I specialize in systems design, conversational UX, and content design, mostly for products with complicated operations behind them. I've also worked as a researcher and a UX Engineer, so I can follow a product from the first interviews to the front-end.",
  timeline: [
    {
      role: 'Senior Product Designer',
      company: 'El Puerto de Liverpool',
      dates: '2026 to present',
    },
    { role: 'Product Designer', company: 'El Puerto de Liverpool', dates: '2025 to 2026' },
    { role: 'UX Designer and UX Engineer', company: 'Ilum', dates: '2021 to 2025' },
  ],
}
