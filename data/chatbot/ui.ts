export const CHAT_NAME = 'Catarsis'

export const CHAT_CTA = 'Ask about Armando'

export const CHAT_WELCOME_MESSAGE =
  "Hey there! I'm Catarsis, Armando's assistant. Ask me anything about his experience, projects, or how to get in touch."

export const INITIAL_SUGGESTIONS = [
  'Give me the 30-second version of his experience',
  'Why did one form take ten pages?',
  'How does he design for a bot that writes its own replies?',
]

export const STORY_SUGGESTIONS: Record<string, string[]> = {
  'invoice-liverpool': [
    'Why did one form take ten pages?',
    'Why merge the two invoicing portals?',
    'What would he do differently on invoicing?',
  ],
  'whatsapp-liverpool': [
    'How does he design for a bot that writes its own replies?',
    'Why does the WhatsApp voice avoid slang?',
    'What stayed when WhatsApp moved to Gemini?',
  ],
  'connect-liverpool': [
    'Why does a Connect folio close after 48 hours?',
    'What got cut from Connect?',
    'What does a sales call leave behind in Connect?',
  ],
  'onkkos-archive': [
    "Why did Onkko's Archive move from web to desktop?",
    "How did players react to the AI in Onkko's Archive?",
    'Why does the app read a profile only every twelve hours?',
  ],
  'design-agent-liverpool': [
    'Why did he build an AI design agent?',
    'What does the agent do, and what do designers decide?',
    'How did he present the AI agent to his director?',
  ],
}

export const LOADING_PHRASES = [
  'Remembering what Armando wrote',
  "Searching through Armando's brain",
  'Asking Armando personally',
  "Checking Armando's notes",
  'Digging through the case studies',
  'Double-checking with Armando',
  'Pulling this from the archive',
  'Giving this some real thought',
  'Consulting the source directly',
  'Flipping back through the portfolio',
]

export const CHAT_DISCLAIMER = 'Answers may be wrong.'

export const CHAT_INPUT_PLACEHOLDER = 'Ask about Armando...'
