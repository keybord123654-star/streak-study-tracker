// app/src/lib/storage.ts
export type SessionMode = 'plain' | 'pomodoro'

export type Session = {
  id: string
  subject: string
  startedAt: string
  durationSec: number
  distractions: number
  note: string
  mode: SessionMode
}

export type Settings = {
  pomodoroWorkMin: number
  pomodoroBreakMin: number
  theme: 'light' | 'dark'
  soundOn: boolean
}

export type Goals = {
  dailyMinutes: number
  weeklyMinutes: number
}

export type StoreShape = {
  sessions: Session[]
  settings: Settings
  goals: Goals
}

const STORAGE_KEY = 'streak-data'

export const DEFAULT_STORE: StoreShape = {
  sessions: [],
  settings: {
    pomodoroWorkMin: 25,
    pomodoroBreakMin: 5,
    theme: 'light',
    soundOn: true,
  },
  goals: {
    dailyMinutes: 60,
    weeklyMinutes: 300,
  },
}

export function loadStore(): StoreShape {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return DEFAULT_STORE
  try {
    const parsed = JSON.parse(raw)
    return {
      sessions: parsed.sessions ?? [],
      settings: { ...DEFAULT_STORE.settings, ...parsed.settings },
      goals: { ...DEFAULT_STORE.goals, ...parsed.goals },
    }
  } catch {
    return DEFAULT_STORE
  }
}

export function saveStore(store: StoreShape): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}
