import type { CaseStudy } from './types'

export const whatsappLiverpool: CaseStudy = {
  slug: 'whatsapp-liverpool',
  product: 'WhatsApp Chatbot',
  client: 'El Puerto de Liverpool',
  dateline: 'Mid 2025',
  topics: 'Conversational UX, Product Design, Content Design',
  headline:
    "Liverpool's WhatsApp channel no longer follows a script. It still speaks the language I designed for it.",
  standfirst:
    "In 2025 I was asked to review the channel's messages.\nI ended up designing its voice, its message patterns, and its design system, then used them to prototype a Gemini agent. When the channel became fully conversational, all of it went in.",
  opening: [
    'A rule-based chatbot can be fixed one flow at a time. An agent that writes its own replies has no flows to fix. What shapes how it talks is decided before it starts talking.',
  ],
  summary: [
    {
      label: 'Role',
      text: "Product Designer on Liverpool's digital customer experience team. In mid 2025 I designed the conversational foundations for the WhatsApp channel and was the only designer on its Gemini proof of concept.",
    },
    {
      label: 'Problem',
      text: "The channel spoke the operation's language. Messages the bot could not understand were the most common way a conversation started and the most common way it ended.",
    },
    {
      label: 'What I designed',
      text: 'A voice and tone guide, message patterns, a design system for WhatsApp screens in Figma, and the documentation to use them.',
    },
    {
      label: 'Result',
      text: "Liverpool's WhatsApp chat now runs on Gemini as a fully conversational agent. A teammate built it on top of everything I had designed, and it still sends messages I wrote.",
    },
  ],
  metrics: [],
  sections: [
    {
      id: 'what-the-bot-didnt-understand',
      label: "What the bot didn't understand",
      title: "A channel that spoke the operation's language",
      blocks: [
        {
          type: 'paragraph',
          text: "El Puerto de Liverpool is one of Mexico's largest retailers, and WhatsApp is where its customers go when an order goes wrong or a charge looks unfamiliar. In 2025 the channel ran on a rule-based bot, and Operations had written most of its flows to take load off live agents.",
        },
        {
          type: 'paragraph',
          text: 'The bot only understood customers who used its words. Messages it could not understand were the most common way a conversation started and the most common way it ended: nearly 29,000 conversations opened with one, and more than 37,000 closed with one.',
        },
        {
          type: 'paragraph',
          text: "The numbers did not point to a technical gap. The channel and its customers were not speaking the same language. The Customer Experience team asked me to review the bot's messages, and rewriting them one by one would not have closed that gap. The channel needed a shared base that every message, and every future flow, could start from.",
        },
        {
          type: 'metrics',
          metrics: [
            {
              value: 'Nearly 29K',
              label: 'Conversations that opened with a message the bot did not understand, 2025',
            },
            {
              value: 'Over 37K',
              label: 'Conversations that closed with one, 2025',
            },
          ],
        },
      ],
    },
    {
      id: 'building-the-base',
      label: 'Building the base',
      title: 'A base every message starts from',
      blocks: [
        {
          type: 'paragraph',
          text: 'So instead of rewriting the messages one by one, I wrote down how the channel should talk. It became a content guide for anyone writing for Liverpool and Suburbia, and the first thing it defines is the voice.',
        },
        {
          type: 'paragraph',
          text: 'The channel is classic and reserved but approachable, warm and professional without being too casual, more cautious than energetic, and customer-centered while still sounding institutional. The tone shifts with the moment, so a delivery update and an unrecognized charge do not sound the same.',
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            title: 'Content guide  ·  Voice personality',
            caption:
              'Voice personality, from the content guide I wrote in 2025. Rebuilt here with the Spanish original and an English translation.',
            content: {
              kind: 'notes',
              groups: [
                {
                  lines: [
                    {
                      text: 'Clásica y reservada, pero accesible.',
                      translation: 'Classic and reserved, but approachable.',
                    },
                  ],
                },
                {
                  lines: [
                    {
                      text: 'Cálida y profesional, sin ser excesivamente casual.',
                      translation: 'Warm and professional, without being too casual.',
                    },
                  ],
                },
                {
                  lines: [
                    {
                      text: 'Más precavida que enérgica.',
                      translation: 'More cautious than energetic.',
                    },
                  ],
                },
                {
                  lines: [
                    {
                      text: 'Centrada en el cliente, sin dejar de sonar institucional.',
                      translation: 'Customer-centered, while still sounding institutional.',
                    },
                  ],
                },
                {
                  heading: '✓  Right',
                  lines: [
                    {
                      text: 'Hola, Carlos.\n\nTu tarjeta se activó con éxito. Ya puedes comenzar a usarla.\n\n¿Puedo ayudarte con algo más? 😊',
                      translation:
                        'Hi, Carlos. Your card was activated successfully. You can start using it now. Can I help you with anything else?',
                    },
                  ],
                },
                {
                  heading: '✕  Wrong',
                  lines: [
                    {
                      text: '¡Hey Carlos! 🎉\n\nYa quedó tu tarjeta, ¡dale con todo!\n\nSi ocupas algo más, aquí andamos.',
                      translation:
                        "Hey Carlos! Your card's all set, go for it! If you need anything else, we're around.",
                    },
                  ],
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'Each trait rules something out. "Classic and reserved" means no slang, even where slang would sound closer to some customers. People write to this channel about money and missing orders, so I chose sounding trustworthy over sounding casual.',
        },
        {
          type: 'paragraph',
          text: 'Then I turned the guide into patterns a reply could be built from. A standard reply opens with context, gives the customer what they need to know, and ends with a next step. When the channel cannot do what the customer asks, the reply says what it can do, offers an alternative, and leaves the conversation open, instead of a bare "I can\'t".',
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            caption:
              "Two message patterns from the content guide, with the guide's own examples in Spanish. Top, a standard reply: context, main content, next step. Bottom, a reply for requests the channel cannot handle: what it can do, an alternative, an open question.",
            content: {
              kind: 'images',
              images: [
                {
                  src: '/images/projects/whatsapp-liverpool/fig-2-patterns.png',
                  width: 1728,
                  height: 2200,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: "For flows that needed screens, I built a design system for WhatsApp in Figma, based on Meta's documentation. The documentation ties it all together, so anyone designing a flow starts from the same components and the base does not depend on me being in the room.",
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Invoicing flow  ·  WhatsApp Flows design system',
            caption:
              "Two screens from the invoicing flow I designed in 2025, built with the WhatsApp Flows design system I based on Meta's documentation.",
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Welcome message',
                  src: '/images/projects/whatsapp-liverpool/fig-2-welcome-2x.png',
                  width: 1096,
                  height: 836,
                  trimCorners: true,
                },
                {
                  label: 'Purchase picker',
                  src: '/images/projects/whatsapp-liverpool/fig-2-picker-2x.png',
                  width: 1096,
                  height: 832,
                  trimCorners: true,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'Other rules every reply had to follow were not mine. Business and technical teams set limits on what the channel could do and requirements the business would not bend on, and the foundations had to work inside them. Until then, everything I had built was written for people. The proof of concept was the first time it had to guide a model.',
        },
      ],
    },
    {
      id: 'testing-it-on-an-agent',
      label: 'Testing it on an agent',
      title: 'Designing for a bot that writes its own replies',
      blocks: [
        {
          type: 'paragraph',
          text: 'In mid 2025, Liverpool tested a Gemini-powered agent to replace the rule-based bot. Google brought the technology, and I was the only designer on the proof of concept.',
        },
        {
          type: 'paragraph',
          text: "With a script, you design every message. With an agent, you design the conditions it writes under, and I already had them written down. Google's team asked me to turn the content guide into the system prompts that would feed the agent directly. In them I shaped how it behaved across different intents and emotional states, wrote example conversations for the critical cases (order issues, credit questions and escalation), and defined how the agent should recover when it misunderstands and when it should hand the customer to a person.",
        },
        {
          type: 'paragraph',
          text: 'The prompts worked as written. The only adjustment stakeholders asked for was a warmer tone with customers. The guide kept growing after the test: version 1.0 had come out in May 2025, and I kept updating it through version 1.1.1 in October.',
        },
      ],
    },
    {
      id: 'when-the-channel-changed',
      label: 'When the channel changed',
      title: 'The base was ready when it mattered',
      blocks: [
        {
          type: 'paragraph',
          text: 'Later, when the channel moved to an agent for good, a teammate took the project to production. They did more research on conversational design and built on the foundations, the design system and the documentation, which were all ready.',
        },
        {
          type: 'paragraph',
          text: 'Today Liverpool\'s WhatsApp chat runs on Gemini and is fully conversational. Nobody scripts its replies anymore, yet when a customer asks for an invoice, the agent answers with the message I wrote for that flow in 2025. When someone asks how to pay "my insurance" without saying which one, it asks which one and lists the options. The old bot did not understand messages like that.',
        },
        {
          type: 'figure',
          figure: {
            number: 4,
            title: 'Invoicing  ·  Design and production',
            caption:
              'The invoicing message I designed in 2025, and the production agent in November 2026 opening with the same words. Below, it asks which insurance the customer means.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Designed, 2025',
                  src: '/images/projects/whatsapp-liverpool/fig-3-designed-2x.png',
                  width: 1096,
                  height: 920,
                  trimCorners: true,
                },
                {
                  label: 'In production, November 2026',
                  src: '/images/projects/whatsapp-liverpool/fig-3-production.png',
                  width: 548,
                  height: 460,
                  trimCorners: true,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'I had also shared the guide with my teammates. They adopted it, and they still ask me for it.',
        },
      ],
    },
    {
      id: 'what-lasted',
      label: 'What lasted',
      title: 'Design what stays stable',
      blocks: [
        {
          type: 'paragraph',
          text: 'The channel had no measurement of its own, so I cannot put a number on this work. What I can show is that it lasted: the interaction model changed completely, and the foundations carried over whole.',
        },
        {
          type: 'quote',
          text: '"When you cannot predict what the product will say, you design how it should sound."',
        },
      ],
    },
  ],
  footnote: 'Message figures from internal Looker Studio dashboards, 2025.',
}
