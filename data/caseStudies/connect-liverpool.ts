import type { CaseStudy } from './types'

export const connectLiverpool: CaseStudy = {
  slug: 'connect-liverpool',
  number: '02',
  product: 'Contact Center Sales Platform',
  client: 'El Puerto de Liverpool',
  dateline: '2025 to 2026',
  topics: 'Systems Design, Product Design, UX Research',
  headline:
    "In Liverpool's old phone sales tool, nothing ever closed. I gave every call a lifecycle.",
  standfirst:
    'CSC kept customer cases open for years, and almost no agent used them to bring a cart back. Designing Connect, its replacement, started with one question: what should a call leave behind?',
  opening: [
    "One agent's case list in CSC showed 27 cases. All 27 were open. The oldest had been open for 2,006 days.",
    'CSC was the tool 40+ agents used to sell over the phone, in a contact center that sells more than a million pesos a day. When the redesign reached me, it had a finished login screen and a development team waiting for designs. Everything after the login was mine to define, including what to do with those cases.',
  ],
  summary: [
    {
      label: 'Role',
      text: 'Sole product designer, from research to high-fidelity prototype. I ran the research with my UX coordinator.',
    },
    {
      label: 'Problem',
      text: 'Agents read several folio numbers and an order number to the customer on every call. Cases never closed, and only two veteran agents used them to resume a cart.',
    },
    {
      label: 'Decision',
      text: 'One folio per call, with four states, a 48-hour window and search by any agent.',
    },
    {
      label: 'Result',
      text: 'In production since January 2026, with the folio as I designed it.',
    },
  ],
  metrics: [
    { value: '2,006 days', label: 'Oldest open case in CSC' },
    { value: '2 of 40+', label: 'Agents who still resumed carts' },
    { value: '48 h', label: 'Before an open folio expires' },
  ],
  sections: [
    {
      id: 'the-floor',
      label: 'The floor',
      title: 'The tool already saved carts. Almost nobody knew.',
      blocks: [
        {
          type: 'paragraph',
          text: 'My coordinator and I interviewed the head trainer, an experienced agent, the platform admin and a team coordinator, and I sat with an agent through live calls. Next to CSC, agents kept their own notes, an Excel file of promotions, the public website and an inventory portal open. The people we interviewed put a typical call at around 30 minutes, against an ideal of seven.',
        },
        {
          type: 'paragraph',
          text: 'CSC opened a case for every call on its own, and nobody closed them. Customers heard several folio numbers plus an order number and lost track of which one mattered. On one of our visits, the coordinators told us only two veteran agents still used cases for their purpose: bringing back a cart when a customer called again.',
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            title: 'CSC  ·  Mis casos (My cases)',
            caption:
              'An agent\'s case list in CSC. All 27 cases say "Abierto" (open). The oldest had been open for 2,006 days.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Captured by an agent',
                  src: '/images/projects/connect-liverpool/fig-1-cases.png',
                  width: 1144,
                  height: 394,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'folio',
      label: 'Folio',
      title: 'One folio per call, from the first search to the last state',
      blocks: [
        { type: 'paragraph', text: 'I turned the case into a folio with four states.' },
        {
          type: 'items',
          items: [
            {
              label: 'Created',
              text: 'When an agent starts helping a customer, a folio is created and tied to that customer.',
            },
            { label: 'Active', text: 'While the call is running.' },
            {
              label: 'Open',
              text: 'When the customer hangs up without buying. Any agent can find the open folio by customer, folio or order number, and resume it.',
            },
            { label: 'Closed', text: 'When the purchase goes through.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'The folio stays in view for the whole call: it has its own place in the navigation, it shows up in search, and it stays in the agent panel while the agent browses the site as the customer.',
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Connect  ·  Open folio',
            caption:
              'An open folio, designed in May 2025. "Retomar folio" resumes it and "Cerrar folio" closes it. It shipped with this design in January 2026.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, May 2025',
                  src: '/images/projects/connect-liverpool/fig-2-open-folio.png',
                  width: 1144,
                  height: 774,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'trade-off',
      label: 'Trade-off',
      title: 'A folio that expires on purpose',
      blocks: [
        {
          type: 'paragraph',
          text: 'An open folio lasts 48 hours, because agents told us most customers call back within two days. The cost is that a customer who calls on day three starts over. I accepted it because the alternative was already on screen: 27 cases nobody trusted and nobody was going to clean by hand.',
        },
      ],
    },
    {
      id: 'scope',
      label: 'Scope',
      title: 'Most of what I designed was cut. The folio shipped.',
      blocks: [
        {
          type: 'paragraph',
          text: 'My first version of Connect covered agents, supervisors and admins, with sales metrics on every home screen. The technical team told me much of it depended on integrations already out of scope. I mapped every feature in an impact/effort matrix, and we negotiated what would ship first. Every metric was cut, and so were most of the admin and agent features. What reached production was the folio, the ability to resume it, and user management for admins.',
        },
        {
          type: 'paragraph',
          text: 'Impersonate mode, where the agent sees the site exactly as the customer does, was defined before I joined. My part was placing it at the center of the agent flow, so an open folio stays in view while the agent shops as the customer.',
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Connect  ·  Agent panel',
            caption:
              'The agent panel while the agent browses the site as the customer. "Atención en curso" (call in progress) keeps the active folio in view.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, 2025',
                  src: '/images/projects/connect-liverpool/fig-3-agent-panel.png',
                  width: 1144,
                  height: 592,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'validation',
      label: 'Validation',
      title: 'Supervisors argued about the folio, which was the point',
      blocks: [
        {
          type: 'paragraph',
          text: 'On 7 May 2025 I took the prototype to seven directors, managers and supervisors. The folio got the longest discussion, and "Cases" became "Folios", the word agents already used. Several of them wanted Notes restricted or removed, worried that unstructured comments would pile up the way the cases had. Notes stayed, but only inside a folio.',
        },
      ],
    },
    {
      id: 'status',
      label: 'Status',
      title: 'In production since January 2026',
      blocks: [
        {
          type: 'paragraph',
          text: 'Connect replaced CSC in January 2026. The folio agents use today looks and works the way I designed it.',
        },
      ],
    },
    {
      id: 'retrospective',
      label: 'Retrospective',
      title: 'What the cut cost',
      blocks: [
        {
          type: 'paragraph',
          text: 'Losing the metrics cost more than the dashboards. Without them, nobody can tell whether Connect made calls shorter than 30 minutes. Next time I would fight to keep one number: call duration.',
        },
        {
          type: 'quote',
          text: '"Every call leaves something behind. I designed what it leaves, and when it goes away."',
        },
      ],
    },
  ],
  footnote:
    'Research report "Nuevo Ventel", March 2025, written with my UX coordinator. Validation workshop with seven stakeholders, May 2025. Sales figure from the contact center\'s internal monitor, November 2026.',
}
