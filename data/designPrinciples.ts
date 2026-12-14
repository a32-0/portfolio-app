export type DesignPrinciple = {
  id: string
  title: string
  description: string
}

export type DesignPrinciplesData = {
  heading: string
  principles: DesignPrinciple[]
}

export const designPrinciples: DesignPrinciplesData = {
  heading: 'My approach',
  principles: [
    {
      id: '01',
      title: 'Systems over screens',
      description:
        "I don't design isolated screens. \nI map how the pieces connect: flows, states, dependencies, before touching high-fidelity.",
    },
    {
      id: '02',
      title: 'Language as a design material',
      description:
        'Some of my most demanding work has no visual layer at all. \nDesigning for a conversational product means clarity of language matters as much as clarity of layout.',
    },
    {
      id: '03',
      title: 'Clarity over volume',
      description:
        "Less navigation, fewer steps, simpler language. \nGood design cuts what doesn't need to be there without losing what makes the experience feel considered.",
    },
    {
      id: '04',
      title: 'Constraints are part of the problem',
      description:
        'Technical limitations, operational dependencies, and organizational resistance are part of the design problem, not obstacles to the solution.',
    },
  ],
}
