import { useState } from 'react'
import type { SessionMode } from '../lib/storage'

type Props = {
  knownSubjects: string[]
  defaultPomodoroWorkMin: number
  defaultPomodoroBreakMin: number
  onStart: (subject: string, mode: SessionMode) => void
}

export function TimerSetup({
  knownSubjects,
  defaultPomodoroWorkMin,
  defaultPomodoroBreakMin,
  onStart,
}: Props) {
  const [subject, setSubject] = useState('')
  const [mode, setMode] = useState<SessionMode>('plain')

  return (
    <div className="timer-setup">
      <h1>Streak</h1>
      <label htmlFor="subject">Subject</label>
      <input
        id="subject"
        list="known-subjects"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="e.g. Math"
      />
      <datalist id="known-subjects">
        {knownSubjects.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>

      <div className="mode-toggle">
        <label>
          <input
            type="radio"
            name="mode"
            checked={mode === 'plain'}
            onChange={() => setMode('plain')}
          />
          Plain timer
        </label>
        <label>
          <input
            type="radio"
            name="mode"
            checked={mode === 'pomodoro'}
            onChange={() => setMode('pomodoro')}
          />
          Pomodoro ({defaultPomodoroWorkMin}/{defaultPomodoroBreakMin})
        </label>
      </div>

      <button disabled={!subject.trim()} onClick={() => onStart(subject.trim(), mode)}>
        Start studying
      </button>
    </div>
  )
}
