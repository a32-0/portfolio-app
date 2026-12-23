export type InlineLink = {
  text: string
  href: string
}

export type Paragraph = string | (string | InlineLink)[]

export type AboutSection = {
  greeting: string
  headline: string
  portrait: { src: string; width: number; height: number; alt: string }
  columns: Paragraph[][]
}

export const aboutSection: AboutSection = {
  greeting: "I'm Armando.",
  headline:
    "I help teams turn operational complexity into interfaces that don't feel complicated, without hiding what it takes to run them.",
  portrait: {
    src: '/images/about/portrait.jpg',
    width: 640,
    height: 800,
    alt: 'Black and white portrait of Armando, smiling at the camera.',
  },
  columns: [
    [
      'I started university in biochemical engineering and finished with a degree in digital arts. Art changed how I see the world, and I came close to giving my life to photography.',
      [
        'I found interface design during an internship and learned the rest on the job. At ',
        { text: 'Ilum', href: 'https://www.linkedin.com/company/ilum-prosperity-sherpas/' },
        ", a design agency, I spent over three years moving from UI to research to UX engineering. Now I'm at ",
        {
          text: 'El Puerto de Liverpool',
          href: 'https://www.linkedin.com/company/elpuertodeliverpool',
        },
        ", one of Mexico's largest retailers.",
      ],
    ],
    [
      'I ask a lot of questions before opening Figma, especially when users, operations, and technology pull in different directions. What drives me is the gap between how hard something is to build and how simple it should feel to use.',
      "I'm based in Mexico and work in Spanish and English.",
    ],
  ],
}
