// app/src/hooks/useTimer.ts
import { useCallback, useEffect, useRef, useState } from 'react'

export function useTimer() {
  const [elapsedSec, setElapsedSec] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [distractions, setDistractions] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSec((s) => s + 1)
      }, 1000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])
  const stop = useCallback(() => {
    setIsRunning(false)
    setElapsedSec(0)
    setDistractions(0)
  }, [])
  const logDistraction = useCallback(() => setDistractions((d) => d + 1), [])

  return { elapsedSec, isRunning, distractions, start, pause, stop, logDistraction }
}
