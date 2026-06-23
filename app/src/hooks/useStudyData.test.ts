// app/src/hooks/useStudyData.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useStudyData } from './useStudyData'

beforeEach(() => {
  localStorage.clear()
})

describe('useStudyData', () => {
  it('starts with no sessions', () => {
    const { result } = renderHook(() => useStudyData())
    expect(result.current.sessions).toEqual([])
  })

  it('adds a session and persists it', () => {
    const { result } = renderHook(() => useStudyData())
    act(() => {
      result.current.addSession({
        subject: 'Math',
        startedAt: '2026-06-24T10:00:00.000Z',
        durationSec: 1500,
        distractions: 1,
        note: 'algebra',
        mode: 'plain',
      })
    })
    expect(result.current.sessions).toHaveLength(1)
    expect(result.current.sessions[0].subject).toBe('Math')

    const { result: result2 } = renderHook(() => useStudyData())
    expect(result2.current.sessions).toHaveLength(1)
  })

  it('updates settings', () => {
    const { result } = renderHook(() => useStudyData())
    act(() => {
      result.current.updateSettings({ theme: 'dark' })
    })
    expect(result.current.settings.theme).toBe('dark')
  })

  it('updates goals', () => {
    const { result } = renderHook(() => useStudyData())
    act(() => {
      result.current.updateGoals({ dailyMinutes: 90 })
    })
    expect(result.current.goals.dailyMinutes).toBe(90)
  })
})
