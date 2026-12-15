<script setup lang="ts">
import { CalendarDays } from '@lucide/vue'
import type {
  GitHubContributionCalendar,
  GitHubContributionDay,
  GitHubContributionLevel
} from '../../../shared/types/github'

interface Props {
  calendar: GitHubContributionCalendar
}

const props = defineProps<Props>()

const { t, locale } = useI18n()

const levelClasses: Record<GitHubContributionLevel, string> = {
  0: 'bg-slate-200 dark:bg-slate-700',
  1: 'bg-blue-200 dark:bg-blue-900',
  2: 'bg-blue-400 dark:bg-blue-700',
  3: 'bg-brand-blue dark:bg-blue-500',
  4: 'bg-brand-violet dark:bg-violet-400'
}

const levels: GitHubContributionLevel[] = [0, 1, 2, 3, 4]

const allDays = computed(() =>
  props.calendar.weeks.flatMap((week) => week.days)
)

const activeDays = computed(() =>
  allDays.value.filter((day) => day.count > 0)
)

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    })
)

const weekdayLabels = computed(() => {
  const formatter = new Intl.DateTimeFormat(locale.value, {
    weekday: 'short',
    timeZone: 'UTC'
  })

  return Array.from({ length: 7 }, (_, index) =>
    formatter.format(
      new Date(Date.UTC(2026, 0, 4 + index))
    )
  )
})


const calendarScroll = ref<HTMLDivElement | null>(null)

const calendarColumns = computed(
  () =>
    `repeat(${Math.max(props.calendar.weeks.length, 1)}, 0.75rem)`
)

const monthFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      month: 'short',
      timeZone: 'UTC'
    })
)

const monthLabels = computed(() => {
  const candidates: {
    column: number
    label: string
  }[] = []

  let previousMonth = ''

  for (const [column, week] of props.calendar.weeks.entries()) {
    const firstDay = week.days[0]

    if (!firstDay) {
      continue
    }

    const monthKey = firstDay.date.slice(0, 7)

    if (monthKey === previousMonth) {
      continue
    }

    previousMonth = monthKey

    candidates.push({
      column,
      label: monthFormatter.value.format(
        new Date(`${firstDay.date}T00:00:00Z`)
      )
    })
  }

  return candidates.filter((month, index) => {
    const nextMonth = candidates[index + 1]

    const availableColumns =
      (nextMonth?.column ?? props.calendar.weeks.length) -
      month.column

    return availableColumns >= 3
  })
})

function formatDate(date: string): string {
  return dateFormatter.value.format(
    new Date(`${date}T00:00:00Z`)
  )
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat(locale.value).format(value)
}

function describeDay(day: GitHubContributionDay): string {
  return t('github.contributionDay', {
    date: formatDate(day.date),
    count: formatNumber(day.count)
  })
}

const dateRange = computed(() => {
  const first = allDays.value[0]
  const last = allDays.value[allDays.value.length - 1]

  if (!first || !last) {
    return ''
  }

  return `${formatDate(first.date)} — ${formatDate(last.date)}`
})

onMounted(() => {
  const element = calendarScroll.value

  if (!element) {
    return
  }

  if (element.scrollWidth > element.clientWidth) {
    element.scrollLeft =
      element.scrollWidth - element.clientWidth
  }
})
</script>

<template>
  <article
    class="surface-card w-full min-w-0 max-w-full rounded-2xl p-5 sm:p-6"
    aria-labelledby="github-calendar-heading"
    data-testid="github-calendar"
  >
    <div class="flex items-center gap-3">
      <CalendarDays
        class="h-5 w-5 text-(--accent-violet)"
        aria-hidden="true"
      />

      <h3
        id="github-calendar-heading"
        class="text-lg font-semibold text-(--text-primary)"
      >
        {{ t('github.calendarTitle') }}
      </h3>
    </div>

    <p class="mt-2 text-sm text-(--text-secondary)">
      {{ t('github.calendarDescription') }}
    </p>

    <p
      v-if="dateRange"
      class="mt-4 font-mono text-xs text-(--text-muted)"
    >
      {{ dateRange }}
    </p>

    
    <div
      ref="calendarScroll"
      class="mt-5 w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-lg pb-3"
      role="region"
      tabindex="0"
      :aria-label="t('github.calendarScrollLabel')"
      data-testid="github-calendar-scroll"
    >
      <div
        class="flex w-max items-start gap-3"
        aria-hidden="true"
      >
        <!-- Weekday labels -->
        <div class="pt-5">
          <div class="grid h-[108px] grid-rows-7 gap-1">
            <span
              v-for="(label, index) in weekdayLabels"
              :key="index"
              class="h-3 text-[10px] leading-3 text-(--text-muted)"
            >
              {{ label }}
            </span>
          </div>
        </div>

        <div>
          <!-- Month labels -->
          <div
            class="mb-1 grid h-4 gap-1"
            :style="{
              gridTemplateColumns: calendarColumns
            }"
          >
            <span
              v-for="month in monthLabels"
              :key="month.column"
              class="truncate text-[10px] capitalize leading-4 text-(--text-muted)"
              :style="{
                gridColumn: `${month.column + 1} / span 3`
              }"
              data-testid="github-calendar-month-label"
            >
              {{ month.label }}
            </span>
          </div>

          <!-- Contribution weeks -->
          <div class="flex gap-1">
            <div
              v-for="(week, index) in calendar.weeks"
              :key="week.days[0]?.date ?? index"
              class="grid h-[108px] w-3 grid-rows-7 gap-1"
            >
              <span
                v-for="day in week.days"
                :key="day.date"
                :title="describeDay(day)"
                :class="[
                  'block h-3 w-3 rounded-[3px]',
                  levelClasses[day.level]
                ]"
                :style="{
                  gridRowStart: day.weekday + 1
                }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <p class="mt-2 text-xs text-(--text-muted) lg:hidden">
      {{ t('github.calendarScrollHint') }}
    </p>

    <!-- Legenda dos níveis -->
    <div
      class="mt-4 flex items-center justify-end gap-2"
      aria-hidden="true"
    >
      <span class="text-xs text-(--text-muted)">
        {{ t('github.less') }}
      </span>

      <span
        v-for="level in levels"
        :key="level"
        :class="[
          'h-3 w-3 rounded-[3px]',
          levelClasses[level]
        ]"
      />

      <span class="text-xs text-(--text-muted)">
        {{ t('github.more') }}
      </span>
    </div>

    <!-- Alternativa acessível ao mapa de contribuições -->
    <details
      class="mt-5 border-t border-(--border-subtle) pt-4"
    >
      <summary
        class="cursor-pointer text-sm font-medium text-(--accent-blue)"
      >
        {{ t('github.calendarDetails') }}
      </summary>

      <ul
        v-if="activeDays.length > 0"
        class="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm text-(--text-secondary)"
      >
        <li
          v-for="day in activeDays"
          :key="day.date"
        >
          {{ describeDay(day) }}
        </li>
      </ul>

      <p
        v-else
        class="mt-3 text-sm text-(--text-muted)"
      >
        {{ t('github.calendarEmpty') }}
      </p>
    </details>
  </article>
</template>
