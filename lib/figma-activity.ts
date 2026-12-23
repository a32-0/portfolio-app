import { FIGMA_ACTIVITY } from '@/data/figmaActivity'

export type ActivityDay = {
  date: string
  count: number
  level: number
}

export type ActivityWeek = {
  days: (ActivityDay | null)[]
  month?: string
}

export type FigmaActivity = {
  total: number
  weeks: ActivityWeek[]
  months: { label: string; count: number }[]
}

const DAYS_SHOWN = 365
const DAY_MS = 86_400_000
const REVALIDATE_SECONDS = 86_400
const TIMEOUT_MS = 8_000

const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })

async function fetchYear(year: number): Promise<Record<string, number>> {
  const response = await fetch(`${FIGMA_ACTIVITY.endpoint}?year=${year}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`Figma activity: ${response.status}`)
  const { dailySummary } = (await response.json()) as { dailySummary: Record<string, number> }
  return dailySummary
}

function toLevel(count: number) {
  return FIGMA_ACTIVITY.levels.filter((minimum) => count >= minimum).length
}

export function buildActivity(counts: Record<string, number>, today: string): FigmaActivity {
  const end = Date.parse(`${today}T00:00:00Z`)
  const start = end - (DAYS_SHOWN - 1) * DAY_MS
  const offset = new Date(start).getUTCDay()

  const weeks: ActivityWeek[] = []
  const months: FigmaActivity['months'] = []
  let total = 0

  for (let index = 0; index < DAYS_SHOWN; index++) {
    const day = new Date(start + index * DAY_MS)
    const date = day.toISOString().slice(0, 10)
    const count = counts[date] ?? 0
    const week = Math.floor((index + offset) / 7)
    const label = monthFormat.format(day)
    const isMonthStart = day.getUTCDate() === 1

    weeks[week] ??= { days: Array<ActivityDay | null>(7).fill(null) }
    weeks[week].days[day.getUTCDay()] = { date, count, level: toLevel(count) }
    if (index === 0 || isMonthStart) months.push({ label, count: 0 })
    months[months.length - 1].count += count
    total += count

    if (isMonthStart) {
      const labelWeek = day.getUTCDay() === 0 ? week : week + 1
      weeks[labelWeek] ??= { days: Array<ActivityDay | null>(7).fill(null) }
      weeks[labelWeek].month = label
    }
  }

  return { total, weeks: weeks.filter((week) => week.days.some(Boolean)), months }
}

export async function getFigmaActivity(): Promise<FigmaActivity | null> {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: FIGMA_ACTIVITY.timeZone }).format(
    new Date()
  )
  const year = Number(today.slice(0, 4))

  try {
    const [previous, current] = await Promise.all([fetchYear(year - 1), fetchYear(year)])
    const activity = buildActivity({ ...previous, ...current }, today)
    return activity.total > 0 ? activity : null
  } catch {
    return null
  }
}
