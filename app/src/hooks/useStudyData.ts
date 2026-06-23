// app/src/hooks/useStudyData.ts
import { useCallback, useState } from 'react'
import { loadStore, saveStore, type Session, type Settings, type Goals } from '../lib/storage'

export function useStudyData() {
  const [store, setStore] = useState(loadStore)

  const addSession = useCallback((session: Omit<Session, 'id'>) => {
    setStore((prev) => {
      const next = {
        ...prev,
        sessions: [...prev.sessions, { ...session, id: crypto.randomUUID() }],
      }
      saveStore(next)
      return next
    })
  }, [])

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setStore((prev) => {
      const next = { ...prev, settings: { ...prev.settings, ...patch } }
      saveStore(next)
      return next
    })
  }, [])

  const updateGoals = useCallback((patch: Partial<Goals>) => {
    setStore((prev) => {
      const next = { ...prev, goals: { ...prev.goals, ...patch } }
      saveStore(next)
      return next
    })
  }, [])

  return {
    sessions: store.sessions,
    settings: store.settings,
    goals: store.goals,
    addSession,
    updateSettings,
    updateGoals,
  }
}
