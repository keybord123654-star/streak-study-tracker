// app/src/components/FocusMode.tsx
import { formatSeconds } from '../lib/format'
import type { PomodoroPhase } from '../hooks/usePomodoro'

type Props = {
  subject: string
  mode: 'plain' | 'pomodoro'
  displaySec: number
  distractions: number
  isRunning: boolean
  pomodoroPhase?: PomodoroPhase
  onPauseResume: () => void
  onStop: () => void
  onDistraction: () => void
}

export function FocusMode({
  subject,
  mode,
  displaySec,
  distractions,
  isRunning,
  pomodoroPhase,
  onPauseResume,
  onStop,
  onDistraction,
}: Props) {
  return (
    <div className="focus-mode">
      <p className="focus-subject">{subject}</p>
      {mode === 'pomodoro' && <p className="focus-phase">{pomodoroPhase === 'work' ? 'Work' : 'Break'}</p>}
      <div className="focus-timer">{formatSeconds(displaySec)}</div>
      <div className="focus-controls">
        <button onClick={onPauseResume}>{isRunning ? 'Pause' : 'Resume'}</button>
        <button onClick={onStop}>Stop</button>
      </div>
      <button className="distraction-button" onClick={onDistraction}>
        I got distracted ({distractions})
      </button>
    </div>
  )
}
