// app/src/App.tsx
import { useEffect, useMemo, useState } from 'react'
import { useStudyData } from './hooks/useStudyData'
import { useTimer } from './hooks/useTimer'
import { usePomodoro } from './hooks/usePomodoro'
import { playChime, notify } from './lib/alerts'
import { TimerSetup } from './components/TimerSetup'
import { FocusMode } from './components/FocusMode'
import { SessionEnd } from './components/SessionEnd'
import { Dashboard } from './components/Dashboard'
import { History } from './components/History'
import { Settings } from './components/Settings'
import type { SessionMode } from './lib/storage'

type View = 'dashboard' | 'setup' | 'focus' | 'sessionEnd' | 'history' | 'settings'

export default function App() {
  const { sessions, settings, goals, addSession, updateSettings, updateGoals } = useStudyData()
  const [view, setView] = useState<View>('dashboard')
  const [activeSubject, setActiveSubject] = useState('')
  const [activeMode, setActiveMode] = useState<SessionMode>('plain')
  const [finishedDurationSec, setFinishedDurationSec] = useState(0)
  const [finishedDistractions, setFinishedDistractions] = useState(0)
  const [sessionStartedAt, setSessionStartedAt] = useState<string | null>(null)

  const timer = useTimer()
  const pomodoro = usePomodoro({
    workMin: settings.pomodoroWorkMin,
    breakMin: settings.pomodoroBreakMin,
    onIntervalEnd: (endedPhase) => {
      if (settings.soundOn) playChime()
      notify('Streak', endedPhase === 'work' ? 'Work interval done — take a break.' : 'Break over — back to work.')
    },
  })

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme
  }, [settings.theme])

  const knownSubjects = useMemo(
    () => Array.from(new Set(sessions.map((s) => s.subject))).sort(),
    [sessions],
  )

  function handleStart(subject: string, mode: SessionMode) {
    setActiveSubject(subject)
    setActiveMode(mode)
    setSessionStartedAt(new Date().toISOString())
    timer.start()
    if (mode === 'pomodoro') {
      pomodoro.reset()
      pomodoro.start()
    }
    setView('focus')
  }

  function handlePauseResume() {
    if (timer.isRunning) {
      timer.pause()
      if (activeMode === 'pomodoro') pomodoro.pause()
    } else {
      timer.start()
      if (activeMode === 'pomodoro') pomodoro.start()
    }
  }

  function handleStop() {
    setFinishedDurationSec(timer.elapsedSec)
    setFinishedDistractions(timer.distractions)
    timer.stop()
    if (activeMode === 'pomodoro') pomodoro.pause()
    setView('sessionEnd')
  }

  function handleSaveSession(note: string) {
    addSession({
      subject: activeSubject,
      startedAt: sessionStartedAt ?? new Date(Date.now() - finishedDurationSec * 1000).toISOString(),
      durationSec: finishedDurationSec,
      distractions: finishedDistractions,
      note,
      mode: activeMode,
    })
  }

  return (
    <div className="app">
      {view !== 'focus' && (
        <nav className="app-nav">
          <button onClick={() => setView('dashboard')}>Dashboard</button>
          <button onClick={() => setView('setup')}>New session</button>
          <button onClick={() => setView('history')}>History</button>
          <button onClick={() => setView('settings')}>Settings</button>
        </nav>
      )}

      {view === 'dashboard' && <Dashboard sessions={sessions} goals={goals} />}

      {view === 'setup' && (
        <TimerSetup
          knownSubjects={knownSubjects}
          defaultPomodoroWorkMin={settings.pomodoroWorkMin}
          defaultPomodoroBreakMin={settings.pomodoroBreakMin}
          onStart={handleStart}
        />
      )}

      {view === 'focus' && (
        <FocusMode
          subject={activeSubject}
          mode={activeMode}
          displaySec={activeMode === 'pomodoro' ? pomodoro.remainingSec : timer.elapsedSec}
          distractions={timer.distractions}
          isRunning={timer.isRunning}
          pomodoroPhase={pomodoro.phase}
          onPauseResume={handlePauseResume}
          onStop={handleStop}
          onDistraction={timer.logDistraction}
        />
      )}

      {view === 'sessionEnd' && (
        <SessionEnd
          subject={activeSubject}
          durationSec={finishedDurationSec}
          distractions={finishedDistractions}
          onSave={handleSaveSession}
        />
      )}

      {view === 'history' && <History sessions={sessions} />}

      {view === 'settings' && (
        <Settings
          settings={settings}
          goals={goals}
          onUpdateSettings={updateSettings}
          onUpdateGoals={updateGoals}
        />
      )}
    </div>
  )
}
