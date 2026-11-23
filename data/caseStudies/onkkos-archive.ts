import type { CaseStudy } from './types'

export const onkkosArchive: CaseStudy = {
  slug: 'onkkos-archive',
  number: '04',
  product: "Onkko's Archive",
  client: 'Personal project',
  dateline: 'August to November 2026',
  topics: 'Product Design, Content Design, AI-assisted development',
  headline: 'Claude wrote the code for my Warframe app. I wrote the 92 rules it had to follow.',
  standfirst:
    "Onkko's Archive went from a first brief to the Microsoft Store in two months. The code came fast. Keeping every product decision mine while an AI wrote that code took a written rule for each one.",
  opening: [
    'The first 32 rules started as comments I pinned on my own wireframes. On October 3, my 66 comments became rules, each tied to the spot it was pinned on. By November 19 there were 92, and every one was settled before its code.',
  ],
  summary: [
    {
      label: 'Role',
      text: 'The only designer, and the owner of the product. I wrote the idea, the rules and the specs and designed every screen in Figma. Claude refined the wording and wrote the code, and I approved or rejected every change.',
    },
    {
      label: 'Problem',
      text: 'Warframe is an online action game with more than a decade of updates. Players who come back after a break find years of new content and no order to it, and the community wiki hands over the whole game at once.',
    },
    {
      label: 'Decision',
      text: 'Write every requirement as a rule before any code, and make the Figma file the only source of truth, so the AI builds what was decided and nothing else.',
    },
    {
      label: 'Result',
      text: "On the Microsoft Store since October 30, 2026. Eleven releases in 19 days, including a player's bug fixed in about two days.",
    },
  ],
  metrics: [
    { value: '92', label: 'Business rules, 24 written after launch' },
    { value: '55 days', label: 'First brief to first release' },
    { value: '~2 days', label: 'Player report to shipped fix' },
    { value: '12%', label: 'Bounce rate in launch week' },
  ],
  sections: [
    {
      id: 'the-product',
      label: 'The product',
      title: 'Built for a player who keeps coming back',
      blocks: [
        {
          type: 'paragraph',
          text: "I've played Warframe on and off for more than a decade, over 1,700 hours. Every time I come back after a break there's so much new content that I don't know where to start. I was the app's first user.",
        },
        {
          type: 'paragraph',
          text: "Onkko's Archive reads a player's public profile and answers two questions. Catch up lists what came out since you last played and marks what you're missing. Plan gives the exact steps to get one thing you want. Every screen follows one principle: show what the player can reach now, and only count what lies beyond, instead of handing over the whole game at once.",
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
          text: "Twelve days after the first brief, I cut every screen that another tool already did well: the community wiki, the studio's own companion app and progress trackers. None of them combined the player's profile with time or order, so that became the whole app, and six sections became three.",
        },
      ],
    },
    {
      id: 'rules',
      label: 'Rules',
      title: 'Every rule started as a design decision',
      blocks: [
        {
          type: 'paragraph',
          text: 'Each rule says what the product needs, where it shows and why, and often the date, who decided and the cost accepted. Specs cite rules by id. When a rule changes, it changes in place, with the date and the reason, so the record shows what I decided and when. The first rules to govern the others set authority: BR-33 says the build looks exactly like the frames, and BR-34 makes Figma the only source of truth. When the code and the design disagree, the code changes.',
        },
        {
          type: 'figure',
          figure: {
            number: 2,
            title: 'Figma comment and business rule · BR-07',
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
                  heading: 'Business rule · BR-07',
                  lines: [
                    { text: 'One profile read per twelve hours' },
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
          text: "The design system was the AI's context too: the code mirrors my Figma variables and components as tokens, and lint rules reject hard-coded colors and any user-facing string outside the content folder, so the AI has nothing to improvise with.",
        },
        {
          type: 'paragraph',
          text: '33 of the 92 rules are about content, so even the greeting was decided: the app says "Welcome, {name}", never "Welcome back", because it had nothing of the player\'s before.',
        },
      ],
    },
    {
      id: 'judgment',
      label: 'Judgment',
      title: 'Twelve hours, argued from how the game is played',
      blocks: [
        {
          type: 'paragraph',
          text: "That first comment asked for eight to twelve hours between profile reads. Later a one-hour window was on the table, so a player who finishes a step would see it the same day. I kept twelve, because of how the game works: almost every item takes more than eight hours to craft, and a player works toward two or three things a day. The game's own item data confirmed it: twelve hours is the shortest usual crafting wait.",
        },
        {
          type: 'paragraph',
          text: "The app only sees an item once it's finished, so nothing it reads changes faster than an item takes to craft. I accepted the cost on purpose: a new player who progresses quickly in the first hours can see slightly old progress for up to twelve hours, and the next read catches up.",
        },
      ],
    },
    {
      id: 'the-pivot',
      label: 'The pivot',
      title: "The game's servers refused the first real read",
      blocks: [
        {
          type: 'paragraph',
          text: "On October 21 the web version went live. Its first request for a real profile, my own, was refused. I checked from three places with my own account. From the hosting service, the game studio's network blocked the request. From my browser, the answer came back in a form a web page isn't allowed to read. From my own computer, it worked. Only the player's own machine can read the profile, the same way the game does.",
        },
        {
          type: 'paragraph',
          text: "Since only the player's computer could read the profile, I decided the app had to become a desktop app. I asked Claude to research what it could run on, with what each option would cost, and I chose.",
        },
        {
          type: 'figure',
          figure: {
            number: 3,
            title: 'Pivot · Desktop options, October 22, 2026',
            caption:
              "The desktop options from Claude's research, October 22, 2026. Electron was the only one that kept every screen as it was.",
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
          text: 'Electron was the one option that kept every screen and every safeguard as they were. The first desktop release shipped about 48 hours later, and the website stayed as a demo with sample players that needs nothing installed. Too many requests from one computer could now lock that player out of the game itself for up to a day, so the limits live in code, with no setting to turn them off and no refresh button.',
        },
      ],
    },
    {
      id: 'launch',
      label: 'Launch',
      title: 'An AI-built app, launched to players who distrust AI',
      blocks: [
        {
          type: 'paragraph',
          text: 'I posted it on Warframe\'s Steam forum on October 30, the day version 1.0 went live on the Microsoft Store. The post said from the start that I built it with help from Claude Code. "Ew, AI. Not letting it anywhere near my account," wrote one player. No AI runs inside the app: it filters the studio\'s own update notes and item data, so the same profile always gives the same answer. I answered each objection by pointing at the public code, and on November 1 I edited the post to say so up front.',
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
          text: 'Other players tried it. One called the first-run walkthrough "Outstanding UX" and reported that the steps for an item listed missions but left out enemies that drop it. I found the cause, wrote rule BR-83 with its own frame the next day, and version 1.3 shipped the fix on November 5, about two days after the report.',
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
                  label: 'The fix, rule BR-83',
                  src: '/images/projects/onkkos-archive/enemy-drop-crop.png',
                  width: 390,
                  height: 442,
                },
              ],
            },
          },
        },
      ],
    },
    {
      id: 'reception',
      label: 'Reception',
      title: 'One forum post, visitors from at least 30 countries',
      blocks: [
        {
          type: 'paragraph',
          text: 'The web demo is the only place I measure, with cookie-free analytics. In launch week it had 106 visitors and 800 page views. Only 12% left after the first page, 94 of the 103 who reached the home page went on to connect a profile, and each visitor saw about seven and a half pages. Steam sent about 70% of them, mostly from the United States and Europe.',
        },
        {
          type: 'metrics',
          metrics: [
            { value: '106', label: 'Visitors in launch week' },
            { value: '12%', label: 'Bounce rate' },
            { value: '91%', label: 'Went on to connect' },
            { value: '30+', label: 'Countries' },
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
                { label: 'Home', value: 103 },
                { label: 'Connect a profile', value: 94 },
                { label: 'Features', value: 78 },
                { label: 'Catch up', value: 43 },
                { label: 'Plan', value: 32 },
              ],
            },
          },
        },
        {
          type: 'paragraph',
          text: "The numbers are small and came from one channel. Visits peaked at about 32 a day after the post and faded within a week, and a post in a community for AI tools got no replies. As of November 13 there were 52 installer downloads, counting updates and my own installs, 7 installs from the Store, all from outside Mexico, and no stars on the repository. The desktop app sends no analytics, by design, so I can't see what installed players do. For a fan app that asks players to paste an account id, I chose trust over measurement.",
        },
      ],
    },
    {
      id: 'takeaway',
      label: 'Takeaway',
      title: 'Keeping the roles apart on paper',
      blocks: [
        {
          type: 'paragraph',
          text: 'I wrote the requirements as the stakeholder, drew them as the designer and accepted them as the product owner. Writing each role down means any line of code traces back through its spec to a rule and a frame, with the date and the reason. Next I want to measure without breaking the promise, with opt-in anonymous counts and tagged links for each community post.',
        },
        {
          type: 'quote',
          text: "“I designed every screen, wrote a spec for each one and reviewed every change before committing it, but Claude wrote most of the code. I'd rather say that than claim a skill I don't have.”",
        },
      ],
    },
  ],
  footnote:
    'Demo traffic from Vercel Web Analytics, rolling 7-day windows between Oct 28 and Nov 13, 2026, never added together; most visits from Mexico were probably mine. Downloads from GitHub releases and installs from Microsoft Partner Center, as of Nov 13, 2026. Rule count from the repository, Nov 19, 2026. Crafting times from the community-maintained @wfcd/items catalog. Player quotes are verbatim from the Steam launch thread, anonymized. Screens from the Figma file the app is built from.',
}
