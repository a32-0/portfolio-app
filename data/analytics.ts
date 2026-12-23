export const UMAMI_SRC = 'https://cloud.umami.is/script.js'
export const UMAMI_WEBSITE_ID = '066dc0e7-ac3f-4b57-8345-5bc19b4bb25b'

export const ANALYTICS_EVENTS = {
  chatOpen: 'catarsis-chat',
  chatQuestion: 'catarsis-question',
  emailNavbar: 'email-navbar',
  emailFooter: 'email-footer',
  linkedinFooter: 'linkedin-footer',
  storyTab: 'story-tab',
  figmaActivity: 'figma-activity',
  caseSource: 'case-source',
} as const

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS]
