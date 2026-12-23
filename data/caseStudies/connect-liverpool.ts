import type { CaseStudy } from './types'

export const connectLiverpool: CaseStudy = {
  slug: 'connect-liverpool',
  product: 'Contact Center Sales Platform',
  client: 'El Puerto de Liverpool',
  dateline: '2025 to 2026',
  topics: 'Systems Design, Product Design, UX Research',
  headline:
    "Liverpool's phone sales tool reached me as a login screen. I designed what came after it.",
  standfirst:
    'The old tool kept customer cases open for years, and almost no agent used them to bring a cart back. Designing Connect, its replacement, meant deciding what a sales call should leave behind, and then keeping it when most of the project was cut.',
  opening: [
    "One agent's case list in the old tool showed 27 cases. The oldest had been open for 2,006 days.",
    'More than 40 agents used that tool to sell over the phone. The redesign had been with my subdirector before it reached me, and it had not moved past a finished login screen. A development team was waiting for designs, and there was no brief. Everything after the login was mine to define, including what to do with those cases.',
  ],
  summary: [
    {
      label: 'Role',
      text: 'Sole product designer, from research to high-fidelity prototype. I ran the research with my UX coordinator.',
    },
    {
      label: 'Problem',
      text: 'There was no brief, only a login screen. Agents worked around the old tool with four other tools open, calls ran around 30 minutes, and customer cases stayed open for years.',
    },
    {
      label: 'Decision',
      text: 'I mapped the old tool and designed the new one for agents, supervisors and admins. When the scope was cut, I kept one folio per call, with four states, a 48-hour window and search by any agent.',
    },
    {
      label: 'Result',
      text: 'In production since January 2026, with my design. About 1.1 million pesos of phone sales go through it each day.',
    },
  ],
  metrics: [],
  sections: [
    {
      id: 'cases-left-open',
      label: 'Cases left open',
      title: 'The tool already saved carts. Almost nobody knew.',
      blocks: [
        {
          type: 'paragraph',
          text: 'First I needed to know what the old tool did all day. My coordinator and I talked with the head trainer, an experienced agent, the platform admin and a team coordinator, and I sat with an agent through live calls. Next to the old tool, agents kept their own notes, an Excel file of promotions, the public website and an inventory portal open. The people we talked to put a typical call at around 30 minutes, against an ideal of seven.',
        },
        {
          type: 'paragraph',
          text: 'The old tool opened a case for every call on its own, and many were never closed. Customers heard several folio numbers plus an order number and lost track of which one mattered. On one of our visits, the coordinators told us only two veteran agents still used cases for their purpose: bringing back a cart when a customer called again.',
        },
        {
          type: 'paragraph',
          text: 'So the old tool already had a way to remember a customer, and almost nobody trusted it. I designed the rest of Connect around that piece.',
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            title: 'Old sales tool  ·  Mis casos (My cases)',
            caption:
              'An agent\'s case list in the old tool, with 27 cases. Every case visible in the list says "Abierto" (open), and the oldest had been open for 2,006 days.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Captured by an agent',
                  src: '/images/projects/connect-liverpool/fig-1-cases-blurred.png',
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
      id: 'built-around-the-folio',
      label: 'Built around the folio',
      title: 'One tool for three roles, with one folio per call at its center',
      blocks: [
        {
          type: 'paragraph',
          text: 'The project manager asked me for a work plan, and I made it a map of the redesign. Module by module, from the login to cancellations, I listed 104 capabilities: 73 the old tool already had, marked to keep, improve or retire, and 31 it was missing. That map guided the first version of Connect, for agents, supervisors and admins, with sales metrics on every home screen. At its center I put something the old tool had and almost nobody used. The case became a folio, one per call, with four states.',
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Work plan  ·  Capability map, March to June 2025',
            caption:
              'My work plan for the redesign, rebuilt here. It lists 104 capabilities, marked to keep, improve, add or retire. Spanish originals in gray.',
            content: {
              kind: 'table',
              note: 'Rebuilt from the original spreadsheet',
              columns: [
                {
                  text: 'Section',
                  translation: 'Submódulo',
                },
                {
                  text: 'Keep',
                  translation: 'Se mantiene',
                },
                {
                  text: 'Improve',
                  translation: 'Mejora',
                },
                {
                  text: 'New',
                  translation: 'Nuevo',
                },
                {
                  text: 'Retire',
                  translation: 'Deprecado',
                },
              ],
              rows: [
                [
                  {
                    text: 'Agent module',
                    translation: 'Módulo del asesor',
                  },
                ],
                [
                  {
                    text: 'Login and authentication',
                    translation: 'Login y autenticación',
                  },
                  '1',
                  '6',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Navigation',
                    translation: 'Navegación',
                  },
                  '3',
                  '0',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Agent home',
                    translation: 'Home del asesor',
                  },
                  '4',
                  '1',
                  '0',
                  '2',
                ],
                [
                  {
                    text: 'Customers',
                    translation: 'Clientes',
                  },
                  '7',
                  '2',
                  '1',
                  '0',
                ],
                [
                  {
                    text: 'Agent options',
                    translation: 'Opciones del asesor',
                  },
                  '2',
                  '0',
                  '2',
                  '0',
                ],
                [
                  {
                    text: 'Cases',
                    translation: 'Casos',
                  },
                  '3',
                  '1',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Cancellations',
                    translation: 'Cancelaciones',
                  },
                  '5',
                  '0',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Other',
                    translation: 'Otras capacidades',
                  },
                  '0',
                  '0',
                  '5',
                  '1',
                ],
                [
                  {
                    text: 'Sales module',
                    translation: 'Módulo de venta',
                  },
                ],
                [
                  {
                    text: 'Store selection',
                    translation: 'Selección de catálogo',
                  },
                  '3',
                  '1',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Product search, listing and detail',
                    translation: 'Búsqueda, PLP y PDP',
                  },
                  '3',
                  '6',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Marketplace',
                    translation: 'Market Place',
                  },
                  '5',
                  '0',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'Cart and checkout',
                    translation: 'Checkout y cobro',
                  },
                  '7',
                  '0',
                  '2',
                  '0',
                ],
                [
                  {
                    text: 'Customer orders',
                    translation: 'Mis compras',
                  },
                  '0',
                  '0',
                  '8',
                  '0',
                ],
                [
                  {
                    text: 'Airtime top-ups',
                    translation: 'Tiempo aire',
                  },
                  '0',
                  '0',
                  '0',
                  '5',
                ],
                [
                  {
                    text: 'Admin modules',
                    translation: 'Módulos de administrador',
                  },
                ],
                [
                  {
                    text: 'User management',
                    translation: 'Administración de usuarios',
                  },
                  '0',
                  '5',
                  '0',
                  '0',
                ],
                [
                  {
                    text: 'User reports',
                    translation: 'Reporte de usuarios',
                  },
                  '0',
                  '0',
                  '13',
                  '0',
                ],
                ['Total, 104 capabilities', '43', '22', '31', '8'],
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'A folio is created when an agent starts helping a customer, and it stays active during the call. If the customer hangs up without buying, it stays open, and any agent can find it by customer, folio or order number and resume it.',
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Connect · Folio states',
            caption:
              'The life of a folio. It closes when the customer buys, when an agent closes it by hand, or after 48 hours.',
            content: {
              kind: 'flow',
              steps: [
                {
                  label: 'Created',
                  translation: 'Creado',
                  text: 'An agent starts helping a customer.',
                },
                {
                  label: 'Active',
                  translation: 'Activo',
                  text: 'The call is in progress.',
                },
                {
                  label: 'Open',
                  translation: 'Abierto',
                  text: 'The customer hangs up without buying. Any agent can resume the folio.',
                  backToPrevious: 'Resumed by any agent',
                },
                {
                  label: 'Closed',
                  translation: 'Cerrado',
                  text: 'The customer buys, an agent closes it by hand, or 48 hours pass.',
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'An open folio lasts 48 hours, because agents told us most customers call back within two days. The cost is that a customer who calls on day three starts over. I accepted it because the alternative was already on screen: a list of 27 cases, some of them years old.',
        },
        {
          type: 'figure',
          figure: {
            number: 4,
            title: 'Connect  ·  Open folio',
            caption:
              'An open folio, designed in May 2025. "Retomar folio" resumes it and "Cerrar folio" closes it. It shipped with this design in January 2026.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, May 2025',
                  src: '/images/projects/connect-liverpool/fig-2-open-folio-v2.png',
                  width: 1144,
                  height: 774,
                  trimCorners: true,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'The folio stays in view for the whole call. It has its own place in the navigation, it shows up in search, and it stays in the agent panel while the agent browses the site as the customer. That browsing mode copies the e-commerce site, with the same catalog and prices, and my e-commerce teammates design it. My part was putting it at the center of the agent flow, with the folio beside it.',
        },
        {
          type: 'figure',
          figure: {
            number: 5,
            title: 'Connect  ·  Agent panel',
            caption:
              'The agent panel while the agent browses the site as the customer. "Atención en curso" (call in progress) keeps the active folio in view.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, 2025',
                  src: '/images/projects/connect-liverpool/fig-3-agent-panel-v2.png',
                  width: 1144,
                  height: 592,
                  trimCorners: true,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'On May 7, 2025, I took the high-fidelity prototype to seven directors, managers and supervisors. The folio got the longest discussion, and "Cases" became "Folios", the word agents already used. Several of them wanted Notes restricted or removed, worried that unstructured comments would pile up the way the cases had. Notes stayed, but only inside a folio. I defined the folio rules, and our business analyst wrote them into the user stories as I had defined them.',
        },
      ],
    },
    {
      id: 'what-survived-the-cut',
      label: 'What survived the cut',
      title: 'Most of what I designed was cut. The folio shipped.',
      blocks: [
        {
          type: 'paragraph',
          text: 'The internal and external technical teams told me much of that first version depended on integrations already out of scope. I mapped every feature by impact and effort, and we negotiated what would ship first. Every metric was cut, and so were most of the admin and agent features. I defended the folio, and it stayed. What reached production was the folio, the ability to resume it, and user management for admins.',
        },
        {
          type: 'paragraph',
          text: "Connect replaced the old tool in January 2026, built by the external team from my designs. The contact center's phone sales now run through it. The folio agents use today looks and works the way I designed it. The figures below show how much depends on the tool, though not how much of it came from the redesign.",
        },
        {
          type: 'metrics',
          metrics: [
            {
              value: '15.9M MXN',
              label: 'Sold through Connect, November 1 to 14, 2026',
            },
            {
              value: '1.1M MXN',
              label: 'Average per day, same period',
            },
            {
              value: '3.16M MXN',
              label: 'Best day, same period',
            },
          ],
        },
      ],
    },
    {
      id: 'what-the-cut-cost',
      label: 'What the cut cost',
      title: 'The cut also took the numbers that would prove it worked',
      blocks: [
        {
          type: 'paragraph',
          text: "Our research report from March 2025 listed shorter calls among the ways to measure the new tool, from around 30 minutes toward the ideal of seven. The metrics went in the cut, so today I can't tell whether Connect made calls shorter, or how many carts folios bring back. What I can describe is what a call leaves behind now. In the old tool, one case had been open for 2,006 days. In Connect, a call that ends without a sale leaves a folio that any agent can pick up for 48 hours, and then it closes.",
        },
        {
          type: 'quote',
          text: '"Every call leaves something behind. I designed what it leaves, and when it goes away."',
        },
      ],
    },
  ],
  footnote:
    "Research report on phone sales, March 2025, written with my UX coordinator. Work plan for the redesign, March to June 2025. Validation workshop with seven stakeholders, May 2025. Sales figures from the contact center's internal monitor, November 2026.",
}
