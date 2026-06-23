// app/src/hooks/usePomodoro.test.ts
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePomodoro } from './usePomodoro'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('usePomodoro', () => {
  it('starts in work phase with full work duration remaining', () => {
    const { result } = renderHook(() => usePomodoro({ workMin: 1, breakMin: 1 }))
    expect(result.current.phase).toBe('work')
    expect(result.current.remainingSec).toBe(60)
  })

  it('counts down remaining seconds while running', () => {
    const { result } = renderHook(() => usePomodoro({ workMin: 1, breakMin: 1 }))
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.remainingSec).toBe(55)
  })

  it('switches to break phase when work runs out', () => {
    const onIntervalEnd = vi.fn()
    const { result } = renderHook(() => usePomodoro({ workMin: 1, breakMin: 1, onIntervalEnd }))
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(60000))
    expect(result.current.phase).toBe('break')
    expect(result.current.remainingSec).toBe(60)
    expect(onIntervalEnd).toHaveBeenCalledWith('work')
  })

  it('switches back to work phase when break runs out', () => {
    const { result } = renderHook(() => usePomodoro({ workMin: 1, breakMin: 1 }))
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(120000))
    expect(result.current.phase).toBe('work')
  })
})
