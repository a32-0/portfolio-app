export type StoryTheme = 'invoicing' | 'whatsapp' | 'connect' | 'onkkos' | 'agent'

export const STORY_THEMES: Record<string, StoryTheme> = {
  'invoice-liverpool': 'invoicing',
  'whatsapp-liverpool': 'whatsapp',
  'connect-liverpool': 'connect',
  'onkkos-archive': 'onkkos',
  'design-agent-liverpool': 'agent',
}

export const STORY_THEME_CLASS: Record<StoryTheme, string> = {
  invoicing: 'story-invoicing',
  whatsapp: 'story-whatsapp',
  connect: 'story-connect',
  onkkos: 'story-onkkos',
  agent: 'story-agent',
}

export function getStoryThemeClass(path: string): string | null {
  const slug = path.match(/^\/work\/([^/#?]+)/)?.[1]
  const theme = slug ? STORY_THEMES[slug] : undefined
  return theme ? STORY_THEME_CLASS[theme] : null
}
