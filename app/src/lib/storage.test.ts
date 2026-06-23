// app/src/lib/storage.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { loadStore, saveStore, DEFAULT_STORE } from './storage'

beforeEach(() => {
  localStorage.clear()
})

describe('storage', () => {
  it('returns default store when nothing saved', () => {
    expect(loadStore()).toEqual(DEFAULT_STORE)
  })

  it('round-trips a saved store', () => {
    const store = {
      ...DEFAULT_STORE,
      sessions: [
        {
          id: '1',
          subject: 'Math',
          startedAt: '2026-06-24T10:00:00.000Z',
          durationSec: 1500,
          distractions: 2,
          note: 'derivatives',
          mode: 'plain' as const,
        },
      ],
    }
    saveStore(store)
    expect(loadStore()).toEqual(store)
  })

  it('falls back to default store on corrupt JSON', () => {
    localStorage.setItem('streak-data', '{not json')
    expect(loadStore()).toEqual(DEFAULT_STORE)
  })
})
