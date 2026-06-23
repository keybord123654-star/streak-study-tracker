// app/src/lib/stats.test.ts
import { describe, it, expect } from 'vitest'
import { totalsForRange, streak, last14DaysSeries, bySubject } from './stats'
import type { Session } from './storage'

function makeSession(overrides: Partial<Session>): Session {
  return {
    id: Math.random().toString(),
    subject: 'Math',
    startedAt: '2026-06-24T10:00:00.000Z',
    durationSec: 1500,
    distractions: 0,
    note: '',
    mode: 'plain',
    ...overrides,
  }
}

describe('totalsForRange', () => {
  it('sums durations within an inclusive date range', () => {
    const sessions = [
      makeSession({ startedAt: '2026-06-20T10:00:00.000Z', durationSec: 600 }),
      makeSession({ startedAt: '2026-06-24T10:00:00.000Z', durationSec: 300 }),
      makeSession({ startedAt: '2026-06-30T10:00:00.000Z', durationSec: 900 }),
    ]
    const total = totalsForRange(sessions, new Date('2026-06-20'), new Date('2026-06-24'))
    expect(total).toBe(900)
  })
})

describe('streak', () => {
  it('counts consecutive days ending today', () => {
    const today = new Date('2026-06-24T12:00:00.000Z')
    const sessions = [
      makeSession({ startedAt: '2026-06-24T08:00:00.000Z' }),
      makeSession({ startedAt: '2026-06-23T08:00:00.000Z' }),
      makeSession({ startedAt: '2026-06-22T08:00:00.000Z' }),
      makeSession({ startedAt: '2026-06-20T08:00:00.000Z' }),
    ]
    expect(streak(sessions, today)).toBe(3)
  })

  it('is zero when there is no session today', () => {
    const today = new Date('2026-06-24T12:00:00.000Z')
    const sessions = [makeSession({ startedAt: '2026-06-22T08:00:00.000Z' })]
    expect(streak(sessions, today)).toBe(0)
  })
})

describe('last14DaysSeries', () => {
  it('zero-fills days with no sessions', () => {
    const today = new Date('2026-06-24T12:00:00.000Z')
    const sessions = [makeSession({ startedAt: '2026-06-24T08:00:00.000Z', durationSec: 1200 })]
    const series = last14DaysSeries(sessions, today)
    expect(series).toHaveLength(14)
    expect(series[13]).toEqual({ date: '2026-06-24', minutes: 20 })
    expect(series[0].minutes).toBe(0)
  })
})

describe('bySubject', () => {
  it('groups minutes by subject within a range', () => {
    const sessions = [
      makeSession({ subject: 'Math', durationSec: 600, startedAt: '2026-06-24T08:00:00.000Z' }),
      makeSession({ subject: 'History', durationSec: 1200, startedAt: '2026-06-24T09:00:00.000Z' }),
      makeSession({ subject: 'Math', durationSec: 300, startedAt: '2026-06-24T10:00:00.000Z' }),
    ]
    const result = bySubject(sessions, new Date('2026-06-24'), new Date('2026-06-24'))
    expect(result).toEqual({ Math: 15, History: 20 })
  })
})
