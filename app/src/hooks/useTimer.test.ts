// app/src/hooks/useTimer.test.ts
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTimer } from './useTimer'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useTimer', () => {
  it('starts at zero and is not running', () => {
    const { result } = renderHook(() => useTimer())
    expect(result.current.elapsedSec).toBe(0)
    expect(result.current.isRunning).toBe(false)
  })

  it('increments elapsed seconds while running', () => {
    const { result } = renderHook(() => useTimer())
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(3000))
    expect(result.current.elapsedSec).toBe(3)
  })

  it('stops incrementing when paused', () => {
    const { result } = renderHook(() => useTimer())
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(2000))
    act(() => result.current.pause())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.elapsedSec).toBe(2)
  })

  it('resumes after pause', () => {
    const { result } = renderHook(() => useTimer())
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(1000))
    act(() => result.current.pause())
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(2000))
    expect(result.current.elapsedSec).toBe(3)
  })

  it('resets elapsed seconds on stop', () => {
    const { result } = renderHook(() => useTimer())
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(4000))
    act(() => result.current.stop())
    expect(result.current.elapsedSec).toBe(0)
    expect(result.current.isRunning).toBe(false)
  })

  it('increments distraction count', () => {
    const { result } = renderHook(() => useTimer())
    act(() => result.current.logDistraction())
    act(() => result.current.logDistraction())
    expect(result.current.distractions).toBe(2)
  })
})
