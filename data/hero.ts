export type TimelineEntry = {
  company: string
  role: string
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
      company: 'El Puerto de Liverpool',
      role: 'Senior Product Designer',
      dates: '2025 to present',
    },
    { company: 'Catarsis', role: 'Independent Product Designer', dates: '2023 to present' },
    { company: 'Ilum Prosperity Sherpas', role: 'UX Engineer', dates: '2021 to 2025' },
  ],
}
