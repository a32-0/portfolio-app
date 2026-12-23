import type { CaseStudy } from './types'

export const invoiceLiverpool: CaseStudy = {
  slug: 'invoice-liverpool',
  product: 'Invoicing Platform',
  client: 'El Puerto de Liverpool',
  dateline: '2025',
  topics: 'UX Research, Interaction Design, UX Writing',
  headline:
    'Liverpool customers had to find the right invoicing portal before they could invoice. I took the choice away.',
  standfirst:
    'The brief asked for a better form. Research showed a different problem: customers only know the code on their ticket, and they kept typing it into a portal that could not read it.',
  opening: [
    "Liverpool's own merchandise and its marketplace sellers each had an invoicing portal. Nothing told customers which one their ticket belonged to. A customer who bought from a marketplace seller would arrive at the merchandise portal, type their data, and get an error that did not say why or where to go instead.",
  ],
  summary: [
    {
      label: 'Role',
      text: "The only designer on Liverpool's invoicing portal, February to December 2025. Research with my UX coordinator.",
    },
    {
      label: 'Problem',
      text: '184,212 visits in January 2025. Visits averaged 35 minutes and 10.63 pages; the main store site averages 5.',
    },
    {
      label: 'Decision',
      text: 'One code field that reads either kind of ticket and adjusts the form behind it, instead of redirecting customers to the other portal.',
    },
    {
      label: 'Result',
      text: 'Live since late 2025. In March 2026, visits averaged 2.93 pages and under 3 minutes, and the bounce rate held at 37 percent.',
    },
  ],
  metrics: [
    {
      value: '10.63 → 2.93',
      label: 'Pages per visit, January 2025 and March 2026',
    },
    {
      value: '35:10 → 2:56',
      label: 'Average visit, same months',
    },
    {
      value: '2 → 1',
      label: 'Invoicing portals',
    },
  ],
  sections: [
    {
      id: 'why-it-took-ten-pages',
      label: 'Why it took ten pages',
      title: 'Ten pages for one form',
      blocks: [
        {
          type: 'paragraph',
          text: 'My UX coordinator and I started with the traffic. In January 2025 the portal had 184,212 visits, and each one averaged 10.63 pages and 35 minutes for a single form. The main store site averages 5.',
        },
        {
          type: 'paragraph',
          text: 'A heuristic review showed where the pages came from. The merchandise portal had no error messages. When something went wrong with your RFC or any other field, it sent you back to its main page, and that was the only sign that something had failed. People started over without knowing what to fix, and every attempt added pages. When it did work, it never said the invoice had been created, and it never emailed it.',
        },
        {
          type: 'paragraph',
          text: 'Contact center agents filled in the rest. They took calls from customers who did not know whether they were an individual or a company taxpayer, from customers who had sent wrong data and could not correct it, and from customers who never got the email and assumed the invoice had failed. The brief was to fix that form, but part of the problem started before it: customers had to pick the right portal first.',
        },
      ],
    },
    {
      id: 'merging-the-portals',
      label: 'Merging the portals',
      title: 'Two portals, one code field',
      blocks: [
        {
          type: 'paragraph',
          text: 'The brief covered the merchandise portal. The back-end development lead, who had always maintained the invoicing services, pushed back: the two portals ran on different systems, and customers could be redirected. He knew what merging them would cost.',
        },
        {
          type: 'paragraph',
          text: "My argument was that a redirect comes too late, because by then the customer has already typed their data and seen an error. Liverpool's system split should not be theirs to figure out. The project managers and the business analyst backed the merge.",
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            title: 'Before  ·  Two invoicing portals',
            caption:
              'The two portals before the redesign. Top, the merchandise portal, which asks for a "Código de facturación" (billing code). Bottom, the marketplace portal, with a form of its own.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'In production until late 2025',
                  src: '/images/projects/invoice-liverpool/fig-2-before.png',
                  width: 1144,
                  height: 1648,
                  trimCorners: true,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'the-new-form',
      label: 'The new form',
      title: 'The same fields, in an order you can follow',
      blocks: [
        {
          type: 'paragraph',
          text: 'In Mexico, an invoice (CFDI) needs your tax ID, tax regime and the purpose of the expense, so no field could go. What I could change was the order, and what the form did with what you typed.',
        },
        {
          type: 'paragraph',
          text: 'It now opens with one "Código de facturación" field that reads either kind of ticket. Enter a marketplace code and the fields after it change to match. Then come three numbered blocks: ticket, tax data, personal data. Returning individual taxpayers type their RFC and the form fills in from their saved data.',
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Liverpool invoicing  ·  Generar factura (generate invoice)',
            caption:
              'The portal in production. One "Código de facturación" (billing code) field reads both kinds of ticket, followed by the three numbered blocks.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'In production, November 2026',
                  src: '/images/projects/invoice-liverpool/fig-3-generate.png',
                  width: 1144,
                  height: 582,
                  trimCorners: true,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'I tested two versions in Maze with 14 participants. The faster one drew more misclicks, most of them on an RFC search that was only a magnifying glass, so it became a labeled button. What shipped took parts of both.',
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Maze test · Two proposals, February 2025, 14 participants',
            caption:
              'My two proposals in a Maze test with 14 participants, February 2025. The first was faster but drew more misclicks. What shipped took parts of both.',
            content: {
              kind: 'table',
              columns: ['Measure', 'Proposal 1', 'Proposal 2'],
              rows: [
                ['Average time to finish', '67.9 s', '86.2 s'],
                ['Misclicks', '58.6%', '28.2%'],
                ['Rating', '4.8 / 5', '4.5 / 5'],
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'Then I added a step to a flow I was trying to shorten: a "Review your data" screen with "Correct data" before the invoice is issued. An invoice is a legal document, and one issued with wrong data costs more to fix than an extra click.',
        },
        {
          type: 'figure',
          figure: {
            number: 4,
            title: 'Liverpool invoicing  ·  Confirmación de datos (review your data)',
            caption:
              'The review screen before the invoice is issued. "Corregir datos" (correct data) goes back to the form. "Generar factura" (issue invoice) sends it.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, 2025',
                  src: '/images/projects/invoice-liverpool/fig-4-review-v2.png',
                  width: 1500,
                  height: 2636,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'what-changed',
      label: 'What changed',
      title: 'What the numbers can and cannot say',
      blocks: [
        {
          type: 'paragraph',
          text: 'Three months after launch, pages per visit fell from 10.63 to 2.93, and the average visit from 35:10 to 2:56. SimilarWeb estimates visit duration and counts idle tabs, so pages per visit is the more solid of the two. The bounce rate barely moved (38.3 to 37.1 percent), so shorter visits do not mean people gave up sooner. Visits also fell, from 184,212 to 123,800, but invoicing traffic swings from month to month, so I do not count that as a result.',
        },
        {
          type: 'figure',
          figure: {
            number: 5,
            title: 'SimilarWeb · Pages per visit',
            caption:
              'Pages per visit, from SimilarWeb estimates. Before the redesign, an invoice took twice the pages of a visit to the main store site. Three months after launch, it took fewer.',
            content: {
              kind: 'bars',
              bars: [
                {
                  label: 'Portal, Jan 2025',
                  value: 10.63,
                },
                {
                  label: 'Main store site',
                  value: 5,
                },
                {
                  label: 'Portal, Mar 2026',
                  value: 2.93,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'what-id-do-differently',
      label: "What I'd do differently",
      title: 'We defined the right KPIs and measured two',
      blocks: [
        {
          type: 'paragraph',
          text: 'Our report listed completion rate and invoicing-related support tickets as KPIs. After launch, all we had was SimilarWeb. I would set up completion tracking before launch, not after.',
        },
        {
          type: 'quote',
          text: '"Customers only know the code on their ticket. Everything else was ours to sort out."',
        },
      ],
    },
  ],
  footnote:
    'Research report on the invoicing process, February 2025, written with my UX coordinator. Traffic estimates from SimilarWeb, January 2025 and March 2026.',
}
