import Container from '@/components/Container'
import { ANALYTICS_EVENTS } from '@/data/analytics'
import { FIGMA_ACTIVITY, FIGMA_ACTIVITY_LABELS } from '@/data/figmaActivity'
import { getFigmaActivity, type ActivityWeek } from '@/lib/figma-activity'

type WeeksProps = {
  weeks: ActivityWeek[]
  columns: number
  width: number
  gap: number
  className?: string
}

const LEVEL_FILL = [
  'fill-activity-0',
  'fill-activity-1',
  'fill-activity-2',
  'fill-activity-3',
  'fill-primary',
]
const LEVEL_BACKGROUND = [
  'bg-activity-0',
  'bg-activity-1',
  'bg-activity-2',
  'bg-activity-3',
  'bg-primary',
]
const HALF_YEAR_WEEKS = 27
const LABEL_WEEKS = 2

function Weeks({ weeks, columns, width, gap, className = '' }: WeeksProps) {
  const cell = (width - gap * (columns - 1)) / columns
  const step = cell + gap
  const height = cell * 7 + gap * 6

  const paths = LEVEL_FILL.map((_, level) =>
    weeks
      .flatMap(({ days }, week) =>
        days.map((day, weekday) =>
          day?.level === level
            ? `M${(week * step).toFixed(2)} ${(weekday * step).toFixed(2)}h${cell.toFixed(2)}v${cell.toFixed(2)}h-${cell.toFixed(2)}z`
            : ''
        )
      )
      .join('')
  )

  return (
    <div className={className} aria-hidden="true">
      <div className="relative h-7 text-xs leading-[1.4] text-neutral-46 md:text-sm">
        {weeks.map(({ month }, week) =>
          month && week <= columns - LABEL_WEEKS ? (
            <span
              key={week}
              className="absolute top-0"
              style={{ left: `${((week * step) / width) * 100}%` }}
            >
              {month}
            </span>
          ) : null
        )}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full">
        {paths.map((path, level) => (
          <path key={level} d={path} className={LEVEL_FILL[level]} />
        ))}
      </svg>
    </div>
  )
}

export default async function FigmaActivity() {
  const activity = await getFigmaActivity()
  if (!activity) return null

  const { total, weeks, months } = activity
  const chartLabel = FIGMA_ACTIVITY_LABELS.chart(
    months.map(({ label, count }) => `${label} ${count}`).join(', ')
  )

  return (
    <section className="bg-white">
      <Container className="flex flex-col gap-6 py-16 lg:gap-10 lg:py-25">
        <h2 className="text-[1.75rem] leading-[1.1] font-bold tracking-[-0.02em] text-balance text-black lg:text-[2.5rem]">
          {FIGMA_ACTIVITY_LABELS.heading(total.toLocaleString('en-US'))}
        </h2>
        <div role="img" aria-label={chartLabel}>
          <Weeks
            weeks={weeks}
            columns={weeks.length}
            width={1200}
            gap={4}
            className="hidden md:block"
          />
          <div className="flex flex-col gap-6 md:hidden">
            {[weeks.slice(0, HALF_YEAR_WEEKS), weeks.slice(HALF_YEAR_WEEKS)].map((half, index) => (
              <Weeks key={index} weeks={half} columns={HALF_YEAR_WEEKS} width={358} gap={3} />
            ))}
          </div>
        </div>
        <div className="flex flex-col items-start gap-3 text-sm leading-[1.4] text-neutral-46 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-1.5">
            <span>{FIGMA_ACTIVITY_LABELS.less}</span>
            {LEVEL_BACKGROUND.map((background) => (
              <span key={background} aria-hidden="true" className={`h-3.5 w-3.5 ${background}`} />
            ))}
            <span>{FIGMA_ACTIVITY_LABELS.more}</span>
          </div>
          <a
            href={FIGMA_ACTIVITY.profileUrl}
            data-umami-event={ANALYTICS_EVENTS.figmaActivity}
            target="_blank"
            rel="noreferrer"
            className="link-hover-underline text-base leading-[1.4] text-black"
          >
            {FIGMA_ACTIVITY_LABELS.link}
          </a>
        </div>
      </Container>
    </section>
  )
}
