// app/src/hooks/usePomodoro.ts
import { useCallback, useEffect, useReducer, useRef, useState } from 'react'

export type PomodoroPhase = 'work' | 'break'

type Options = {
  workMin: number
  breakMin: number
  onIntervalEnd?: (endedPhase: PomodoroPhase) => void
}

type State = {
  phase: PomodoroPhase
  remainingSec: number
}

type Action =
  | { type: 'tick'; workSec: number; breakSec: number }
  | { type: 'reset'; workSec: number }

function reducer(state: State, action: Action): State {
  if (action.type === 'reset') {
    return { phase: 'work', remainingSec: action.workSec }
  }
  if (state.remainingSec > 1) {
    return { phase: state.phase, remainingSec: state.remainingSec - 1 }
  }
  const nextPhase: PomodoroPhase = state.phase === 'work' ? 'break' : 'work'
  return {
    phase: nextPhase,
    remainingSec: nextPhase === 'work' ? action.workSec : action.breakSec,
  }
}

export function usePomodoro({ workMin, breakMin, onIntervalEnd }: Options) {
  const [state, dispatch] = useReducer(reducer, {
    phase: 'work' as PomodoroPhase,
    remainingSec: workMin * 60,
  })
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const onIntervalEndRef = useRef(onIntervalEnd)
  onIntervalEndRef.current = onIntervalEnd
  const workMinRef = useRef(workMin)
  workMinRef.current = workMin
  const breakMinRef = useRef(breakMin)
  breakMinRef.current = breakMin
  // Mirrors `state` but is updated synchronously by this effect on every
  // tick, independent of React's render cycle. This is needed because under
  // fake timers (and in general, since dispatches within the same effect
  // don't re-render between ticks) `state` itself may be stale across
  // consecutive interval callbacks within the same flush.
  const tickStateRef = useRef(state)
  tickStateRef.current = state

  useEffect(() => {
    if (!isRunning) return
    intervalRef.current = setInterval(() => {
      const { phase, remainingSec } = tickStateRef.current
      const workSec = workMinRef.current * 60
      const breakSec = breakMinRef.current * 60

      if (remainingSec <= 1) {
        onIntervalEndRef.current?.(phase)
        const nextPhase: PomodoroPhase = phase === 'work' ? 'break' : 'work'
        tickStateRef.current = {
          phase: nextPhase,
          remainingSec: nextPhase === 'work' ? workSec : breakSec,
        }
      } else {
        tickStateRef.current = { phase, remainingSec: remainingSec - 1 }
      }

      dispatch({ type: 'tick', workSec, breakSec })
    }, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])
  const reset = useCallback(() => {
    setIsRunning(false)
    tickStateRef.current = { phase: 'work', remainingSec: workMin * 60 }
    dispatch({ type: 'reset', workSec: workMin * 60 })
  }, [workMin])

  return {
    phase: state.phase,
    remainingSec: state.remainingSec,
    isRunning,
    start,
    pause,
    reset,
  }
}
