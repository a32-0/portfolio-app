import type { CaseStudy } from './types'

export const designAgentLiverpool: CaseStudy = {
  slug: 'design-agent-liverpool',
  product: 'AI Design Agent',
  client: 'El Puerto de Liverpool',
  dateline: 'November 2026 to present',
  topics: 'AI Workflow, Product Design, Design Systems',
  headline:
    'Design decisions were being made with AI and without UX. I built a way to take them back.',
  standfirst:
    "In late 2026, the technology team redrew Liverpool's WhatsApp flows with AI, outside the UX team. I used the same AI with our library and our rules, then took the result to my director and my team. If we didn't lead these tools, someone else would.",
  opening: [
    "For more than a year I had designed the voice, the message patterns and the components behind Liverpool's WhatsApp channel. Then the flows were redrawn without me.",
  ],
  summary: [
    {
      label: 'Role',
      text: 'Product designer. I built the agent, set its rules and presented it. Claude writes the files and builds the screens.',
    },
    {
      label: 'Problem',
      text: 'Another team could produce screens with AI faster than UX could review them.',
    },
    {
      label: 'Decision',
      text: 'Use the same AI under our rules, and show the conflict behind it to our director.',
    },
    {
      label: 'Result',
      text: 'A working pilot, and a director who said this was the direction to take. By my estimate, a flow went from days or weeks to hours.',
    },
  ],
  metrics: [
    {
      value: '22 screens',
      label: 'In the pilot',
    },
    {
      value: '1 day',
      label: 'To set up the first rules',
    },
    {
      value: '20+ designers',
      label: 'In the room',
    },
  ],
  sections: [
    {
      id: 'when-speed-skipped-ux',
      label: 'When speed skipped UX',
      title: 'The screens looked finished. UX had not made the decisions.',
      blocks: [
        {
          type: 'paragraph',
          text: "The technology team was moving the chatbot from a scripted tool to Google's framework for AI agents. They started from my designs, added rules from a conversational UX agent of their own, and redrew the flows in Figma with Claude.",
        },
        {
          type: 'paragraph',
          text: 'It was fast. But the new file did not use our component library or our content guide. In one flow, wording that UX and the credit team had approved together came back changed, and nobody had validated it.',
        },
        {
          type: 'paragraph',
          text: 'The chatbot could now write its own replies, but it still needed designed flows: menus, forms, service hours, the moment a person takes over. All of them had to come back to our system. By hand, each one meant days or weeks, and the next batch could arrive before I finished.',
        },
      ],
    },
    {
      id: 'same-ai-our-rules',
      label: 'Same AI, our rules',
      title: 'I gave the tool what it was missing',
      blocks: [
        {
          type: 'paragraph',
          text: 'My teammates already used AI. But asking a chat to "review this design" gets you a general opinion. It doesn\'t know our components, what WhatsApp allows or which wording the business has approved.',
        },
        {
          type: 'paragraph',
          text: 'So I built an agent in Claude that reads all of that before it draws anything. It is a folder of text files that a designer can open and correct. Use only components from the published library. Take wording from the messages QA validated, and report any text that came from somewhere else.',
        },
        {
          type: 'paragraph',
          text: 'The first rules took one day. Then the agent built the welcome flow, with every component on its screens linked to our library. I had something to show.',
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            caption:
              "A screen from the technology team's file, with internal notes inside the chat, and a screen the agent built with our library. They show different conversations.",
            content: {
              kind: 'images',
              images: [
                {
                  src: '/images/projects/design-agent-liverpool/fig-1-technology-team.png',
                  width: 786,
                  height: 1704,
                },
                {
                  src: '/images/projects/design-agent-liverpool/fig-1-agent.png',
                  width: 786,
                  height: 1704,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'the-case-i-took-to-my-director',
      label: 'The case I took to my director',
      title: 'I almost left the conflict out',
      blocks: [
        {
          type: 'paragraph',
          text: 'My subdirector asked me to present the agent to our director and the whole UX team, to show what it could do for us. A demo would have been enough. I wanted to start with the problem: these flows had been designed without us.',
        },
        {
          type: 'paragraph',
          text: "I wasn't sure I should. I didn't want to turn the technology team into the villain in front of a director. I took the idea to my subdirector, and she told me to tell it. Several of my colleagues had been through the same thing.",
        },
        {
          type: 'paragraph',
          text: 'So in November I told it to more than 20 designers, our coordinators, our UX manager, my subdirector and the director. I kept the problem on the file and on where the decisions had been made. The goal on the slide was to take back the experience decisions with the same tool, but with our rules.',
        },
        {
          type: 'paragraph',
          text: "Then I showed how the work would be divided. The agent builds the first draft and audits it. The team chooses the sources, reviews every screen and decides the experience. What we correct more than once becomes a rule. And I said what worried me most: if we didn't take the reins of this technology, someone else would, and we would keep falling behind.",
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Presentation · November 2026',
            caption:
              'The slide that divided the work between the agent and the team, rebuilt here in English.',
            content: {
              kind: 'lists',
              lists: [
                {
                  heading: 'What the agent does',
                  items: [
                    'Builds the first draft with real components',
                    'Automates repetitive tasks',
                    'Audits the result and reports back',
                    'Flags which screens change when a document changes',
                  ],
                },
                {
                  heading: 'What stays with the team',
                  items: [
                    'Decides the experience, using our own judgment',
                    'Refines the details of every screen',
                    'Talks with operations, the business, functional teams, and IT',
                    'Makes the decisions',
                    'Maintains the UI kits, rules, and conventions',
                  ],
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'My director said this was the direction we should be taking. He also saw a way to connect the agent with a project of his that speeds up how requirements are written.',
        },
      ],
    },
    {
      id: 'rules-still-need-a-reviewer',
      label: 'Rules still need a reviewer',
      title: 'Leading the tool means correcting it',
      blocks: [
        {
          type: 'paragraph',
          text: 'The weeks after the presentation tested that division. On an internal dashboard for the contact center, the agent added screens no requirement mentioned, such as an end-of-day warning. They looked reasonable, and that was the risk: a developer could have built them.',
        },
        {
          type: 'paragraph',
          text: 'I removed them the next day and set a rule. The agent adds a scenario only when a source asks for it, and brings me a question about everything else. Someone has to answer those questions, and I prefer that to finding an invented screen in production.',
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Contact center dashboard · December 2026',
            caption:
              'The screens I removed from the dashboard and the rule that came out of the correction. Rebuilt here.',
            content: {
              kind: 'lists',
              lists: [
                {
                  heading: 'Screens the agent added',
                  items: [
                    'Attempt 1 of 3',
                    'Number typed with an error',
                    'Attempts used up',
                    'Case logged as no answer',
                    'End of the day',
                  ],
                },
                {
                  heading: 'The rule',
                  items: [
                    'Add a screen, state or message only when a source explicitly requires it',
                    'Anything else goes to the designer as a question first',
                    'Never build it without a yes',
                    'Every delivery says which line of the source asks for each new scenario',
                  ],
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'I also gave the same rules to another AI tool. The result looked polished, but it had drawn screens by hand and put four reply buttons on a message where WhatsApp allows three. The rules only work with a designer behind them.',
        },
      ],
    },
    {
      id: 'an-agent-for-each-designer',
      label: 'An agent for each designer',
      title: 'The next step is for my team to build their own',
      blocks: [
        {
          type: 'paragraph',
          text: "After the presentation, some of my teammates came to me with questions about building with an agent. Later, the technology team gave us Claude accounts. I can't say my presentation caused it, but the tool that had left us out was now in our hands.",
        },
        {
          type: 'paragraph',
          text: 'For now I am the only one using this agent, and the WhatsApp flows are still in progress. I have prepared a tutorial that takes a designer from installing the tool to creating an agent with the rules of their own product.',
        },
        {
          type: 'quote',
          text: '"We used the same AI. The difference was whose judgment it followed."',
        },
      ],
    },
  ],
  footnote:
    "Based on the agent's files, its decision log and the presentation, November and December 2026. Internal names, links and data are left out.",
}
