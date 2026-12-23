export const FIGMA_ACTIVITY = {
  endpoint: 'https://api.sixelf.com/api/v1/users/rour/contributions',
  profileUrl: 'https://sixelf.com/rour',
  timeZone: 'America/Mexico_City',
  levels: [1, 4, 7, 12],
}

export const FIGMA_ACTIVITY_LABELS = {
  heading: (total: string) => `${total} contributions in Figma in the last 12 months`,
  chart: (months: string) => `Contributions per month: ${months}`,
  less: 'Less',
  more: 'More',
  link: 'See it on Sixelf ↗',
}
