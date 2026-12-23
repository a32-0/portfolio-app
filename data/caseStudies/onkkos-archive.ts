import type { CaseStudy } from './types'

export const onkkosArchive: CaseStudy = {
  slug: 'onkkos-archive',
  product: 'Videogame Companion App',
  client: 'Personal project',
  dateline: 'August 2026 to present',
  topics: 'Product Design, Content Design, AI-assisted development',
  headline: 'I designed the Warframe app I needed every time I came back to the game.',
  standfirst:
    "Onkko's Archive tells returning players what they missed and what to do next. I made every product decision and directed Claude, which wrote the code. The app lost its platform the day it went live, then launched to players who didn't want AI near their accounts.",
  opening: [
    "I've played Warframe on and off for more than a decade, over 1,700 hours. Every time I come back after a break, there is so much new content that I don't know where to start. In August 2026 I began designing the app I wanted on those days.",
  ],
  summary: [
    {
      label: 'Role',
      text: 'Product owner and only designer. I decided what the app does, designed every screen and approved or rejected every change. Claude wrote the code.',
    },
    {
      label: 'Problem',
      text: 'Players who return to Warframe find years of new content and no order to it.',
    },
    {
      label: 'Decision',
      text: "Before going public, settle the design and the rules first and the code last. When the game's servers refused the web version, turn it into a desktop app.",
    },
    {
      label: 'Result',
      text: 'On the Microsoft Store since October 30, 2026, and still updated. A bug reported by a player was fixed in about two days.',
    },
  ],
  metrics: [
    {
      value: '55 days',
      label: 'First brief to first release',
    },
    {
      value: '~2 days',
      label: 'Player report to shipped fix',
    },
    {
      value: '8 days',
      label: "From the game's Tau update to the app",
    },
  ],
  sections: [
    {
      id: 'lost-after-a-break',
      label: 'Lost after a break',
      title: 'The wiki had every answer except where to start',
      blocks: [
        {
          type: 'paragraph',
          text: "Warframe is an online action game with more than a decade of updates. The community wiki explains all of it, but it hands over the whole game at once. It doesn't know what you already have or what came out while you were away.",
        },
        {
          type: 'paragraph',
          text: "My own first version tried to cover too much as well. Twelve days after the first brief, I cut every screen that another tool already did well: the wiki, the studio's companion app and the progress trackers. Six sections became three. What stayed was the part none of them combined, a player's own profile with time and order.",
        },
        {
          type: 'paragraph',
          text: 'The app reads that public profile and answers two questions: what came out since you last played, and what are the exact steps to get the one thing you want. It shows what you can reach now and only counts the rest.',
        },
        {
          type: 'figure',
          figure: {
            number: 1,
            title: "Onkko's Archive · Three screens",
            caption:
              "Three screens from the Figma file the app was built from: where to start, what's new since your last session, and the steps to get one item.",
            content: {
              kind: 'images',
              images: [
                {
                  label: 'Where to start',
                  src: '/images/projects/onkkos-archive/where-to-start.png',
                  width: 390,
                  height: 844,
                },
                {
                  label: "What's new",
                  src: '/images/projects/onkkos-archive/whats-new.png',
                  width: 390,
                  height: 844,
                },
                {
                  label: 'Step by step',
                  src: '/images/projects/onkkos-archive/step-by-step.png',
                  width: 390,
                  height: 844,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'I knew what the app had to do. Claude was writing the code, so I needed a way to make sure it built that and nothing else.',
        },
      ],
    },
    {
      id: 'directing-the-ai',
      label: 'Directing the AI',
      title: 'I stopped building fast and started deciding first',
      blocks: [
        {
          type: 'paragraph',
          text: 'The first weeks were fast and messy. Claude and I added whole sections and deleted them days later. One of my commit messages was "More progress, send help". On October 4 I decided to release the app, and I changed the order: the design in Figma first, then the written rules and a spec for each screen, and only then the code. Many of those rules began as comments I had pinned on my own wireframes. When the code and the design disagreed, the code changed.',
        },
        {
          type: 'paragraph',
          text: "One of the first rules I settled came from a disagreement with Claude. The app has to ask the game's servers for each profile, and Claude proposed doing it every hour, so a player who finished something would see it the same day. I said twelve. Another developer had reported being locked out of the game for up to a day after too many requests, and I knew how Warframe is played. You work toward two or three things a day, then wait for them to be built. The game's data agreed: most weapons take twelve hours, and most playable characters take three days.",
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Figma comment and the rule it became',
            caption:
              'A comment I left on my wireframes on September 20, 2026, and the rule it became. Rebuilt here with the Spanish original and an English translation.',
            content: {
              kind: 'notes',
              groups: [
                {
                  heading: 'Figma comment · September 20, 2026',
                  lines: [
                    {
                      text: '¿Podríamos limitar el tiempo de actualización cada 8 - 12 horas para penalizar las llamadas al Endpoint?',
                      translation:
                        'Could we limit updates to every 8 to 12 hours, to cut down calls to the endpoint?',
                    },
                  ],
                },
                {
                  heading: 'Business rule',
                  lines: [
                    {
                      text: 'One profile read per twelve hours',
                    },
                    {
                      text: 'Rule: one profile read every twelve hours. Settled on twelve on 2026-10-04.',
                    },
                  ],
                  note: 'Amended in place on 2026-10-21 and 2026-11-01',
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'That choice has a cost. New players move fast in their first hours, and they can see progress that is up to twelve hours old. I accepted it, and on October 21 the app went live on the web.',
        },
      ],
    },
    {
      id: 'refused-by-the-servers',
      label: 'Refused by the servers',
      title: 'The first real profile never loaded',
      blocks: [
        {
          type: 'paragraph',
          text: "The first profile it asked for was mine, and the game studio's network refused it. I tried from three places. The web server was blocked, my browser wasn't allowed to read the answer, and my own computer got the profile. Only the player's machine could read it, the same way the game does.",
        },
        {
          type: 'paragraph',
          text: "I didn't look for a way to disguise the server. Refusing it was the studio's choice. But without real profiles there was no product, so I decided to turn it into a desktop app that runs on the player's own computer. That reversed my first brief, which said it would live on the web. Once I had decided, I asked Claude to research the ways to build it and what each would cost, and I chose the one that kept every screen as it was.",
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Pivot · Desktop options, October 22, 2026',
            caption:
              'The options Claude researched after I decided on a desktop app, October 22, 2026. Electron was the only one that kept every screen as it was.',
            content: {
              kind: 'table',
              columns: ['Option', 'For', 'Against'],
              rows: [
                [
                  'Desktop app (Electron)',
                  'Every screen runs unchanged inside it',
                  'A download of about 100 MB',
                ],
                [
                  'Lighter desktop app (Tauri)',
                  'Smaller installer',
                  'A second process and new languages to maintain',
                ],
                [
                  'Tauri, no server',
                  'About 10 MB, same code for phones',
                  "Every screen's data loading rewritten",
                ],
                ['Native Windows app', 'Lightest', 'Windows only, everything rewritten'],
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'The first desktop version shipped about two days later, and the website stayed as a demo with sample players. The app worked. Now I had to ask strangers to install it, give it their account ID and accept that an AI had written its code.',
        },
      ],
    },
    {
      id: 'facing-the-players',
      label: 'Facing the players',
      title: 'I told them about the AI before they asked',
      blocks: [
        {
          type: 'paragraph',
          text: 'On October 30, the day it reached the Microsoft Store, I posted it on Warframe\'s Steam forum. The post said from the start that I had built it with Claude Code. "Ew, AI. Not letting it anywhere near my account," one player wrote. Another warned that it was phishing.',
        },
        {
          type: 'paragraph',
          text: 'I answered with what they could check. The code is public and the app asks for no password. No AI runs inside it. When a player asked if I had written the code myself, I said no.',
        },
        {
          type: 'quote',
          text: '"I designed every screen, wrote a spec for each one and reviewed every change before committing it, but Claude wrote most of the code. I\'d rather say that than claim a skill I don\'t have."',
        },
        {
          type: 'figure',
          figure: {
            number: 4,
            title: 'Steam · Launch post, October 30, 2026',
            caption:
              'The launch post on Steam, edited on November 1 to say that no AI runs inside the app.',
            content: {
              kind: 'images',
              images: [
                {
                  src: '/images/projects/onkkos-archive/steam-post-crop.png',
                  width: 1275,
                  height: 1845,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'One player told me it wasn\'t cool that I had used Claude, and then added: "But I do appreciate that you clearly aren\'t a vibe-coding doofus about it." Three days later they had tried the web demo. They called the first-run walkthrough "Outstanding UX" and reported a bug: the steps for an item left out the enemies that drop it.',
        },
      ],
    },
    {
      id: 'keeping-it-alive',
      label: 'Keeping it alive',
      title: 'The game keeps changing, and so does the app',
      blocks: [
        {
          type: 'paragraph',
          text: 'I found the cause, drew the fix, and version 1.3 shipped it about two days after the report.',
        },
        {
          type: 'figure',
          figure: {
            number: 5,
            title: "Onkko's Archive · Walkthrough and fix",
            caption:
              'Left, the first-run walkthrough a player called "Outstanding UX". Right, the frame I drew for the fix: when missions fill the list, the last way is the best enemy.',
            content: {
              kind: 'images',
              images: [
                {
                  label: 'First-run walkthrough',
                  src: '/images/projects/onkkos-archive/tour-catch-up.png',
                  width: 390,
                  height: 844,
                },
                {
                  label: 'The fix, November 2026',
                  src: '/images/projects/onkkos-archive/enemy-drop-crop.png',
                  width: 390,
                  height: 442,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: "In launch week the web demo had 106 visitors, about 70% of them from Steam. That is a small number, and it fell to 20 a week once the post faded. The people who came explored it: only 12% left after the first page. The desktop app sends no analytics, so I can't see what happens after someone installs it. I was asking players to trust it with their account ID, and I chose that trust over measuring them.",
        },
        {
          type: 'metrics',
          metrics: [
            {
              value: '106',
              label: 'Visitors in launch week',
            },
            {
              value: '12%',
              label: 'Bounce rate',
            },
            {
              value: '7.5',
              label: 'Pages per visitor',
            },
            {
              value: '30+',
              label: 'Countries by November 13',
            },
          ],
        },
        {
          type: 'figure',
          figure: {
            number: 6,
            title: 'Web demo · Visitors per page, Oct 28 to Nov 4, 2026',
            caption: 'Visitors per page in the web demo during launch week. Vercel Web Analytics.',
            content: {
              kind: 'bars',
              bars: [
                {
                  label: 'Home',
                  value: 103,
                },
                {
                  label: 'Connect a profile',
                  value: 94,
                },
                {
                  label: 'Features',
                  value: 78,
                },
                {
                  label: 'Catch up',
                  value: 43,
                },
                {
                  label: 'Plan',
                  value: 32,
                },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: 'On December 9 Warframe released Tau, its first major update since my launch. I had prepared for that. One command collects the new game data, places what it can and reports what still needs a source. This time it found 427 new things, including some from earlier updates, and placed 147 on its own. Tau was in the app eight days after it came out.',
        },
        {
          type: 'paragraph',
          text: 'I keep those scripts and a maintenance guide because I want to be able to run this app without an AI. I enjoy updating it, and I plan to keep going.',
        },
      ],
    },
  ],
  footnote:
    'Source code and releases: github.com/a32-0/onkkos-archive. Launch thread on Steam: "I made a free Warframe companion". Demo traffic from Vercel Web Analytics: launch week is Oct 28 to Nov 4, 2026, and the later week is Nov 6 to 13. Crafting times from the community-maintained @wfcd/items catalog. Player quotes are verbatim from the Steam thread. Tau figures from the app\'s content review of Dec 16, 2026.',
  footnoteLinks: [
    {
      text: 'github.com/a32-0/onkkos-archive',
      href: 'https://github.com/a32-0/onkkos-archive',
    },
    {
      text: 'I made a free Warframe companion',
      href: 'https://steamcommunity.com/app/230410/discussions/0/570427373261230765/',
    },
  ],
}
