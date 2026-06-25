// app/src/lib/stats.ts
import type { Session } from './storage'

function dayKey(d: Date): string {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

const DAY_MS = 24 * 60 * 60 * 1000

function rangeBoundsMs(start: Date, end: Date): [number, number] {
  return [startOfDay(start).getTime(), startOfDay(end).getTime() + DAY_MS - 1]
}

export function totalsForRange(sessions: Session[], start: Date, end: Date): number {
  const [startMs, endMs] = rangeBoundsMs(start, end)
  return sessions
    .filter((s) => {
      const t = new Date(s.startedAt).getTime()
      return t >= startMs && t <= endMs
    })
    .reduce((sum, s) => sum + s.durationSec, 0)
}

export function streak(sessions: Session[], today: Date): number {
  const daysWithSessions = new Set(sessions.map((s) => dayKey(new Date(s.startedAt))))
  let count = 0
  const cursor = startOfDay(today)
  while (daysWithSessions.has(dayKey(cursor))) {
    count += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return count
}

export function last14DaysSeries(
  sessions: Session[],
  today: Date,
): { date: string; minutes: number }[] {
  const totalsByDay = new Map<string, number>()
  for (const s of sessions) {
    const key = dayKey(new Date(s.startedAt))
    totalsByDay.set(key, (totalsByDay.get(key) ?? 0) + s.durationSec)
  }
  const series: { date: string; minutes: number }[] = []
  for (let i = 13; i >= 0; i--) {
    const d = startOfDay(today)
    d.setDate(d.getDate() - i)
    const key = dayKey(d)
    series.push({ date: key, minutes: Math.round((totalsByDay.get(key) ?? 0) / 60) })
  }
  return series
}

export function bySubject(sessions: Session[], start: Date, end: Date): Record<string, number> {
  const [startMs, endMs] = rangeBoundsMs(start, end)
  const result: Record<string, number> = {}
  for (const s of sessions) {
    const t = new Date(s.startedAt).getTime()
    if (t < startMs || t > endMs) continue
    result[s.subject] = (result[s.subject] ?? 0) + Math.round(s.durationSec / 60)
  }
  return result
}
