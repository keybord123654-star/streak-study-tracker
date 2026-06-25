// app/src/components/History.tsx
import { useMemo, useState } from 'react'
import { formatSeconds } from '../lib/format'
import type { Session } from '../lib/storage'

type Props = {
  sessions: Session[]
}

export function History({ sessions }: Props) {
  const [filter, setFilter] = useState('all')
  const subjects = useMemo(
    () => Array.from(new Set(sessions.map((s) => s.subject))).sort(),
    [sessions],
  )
  const sorted = useMemo(
    () =>
      [...sessions]
        .filter((s) => filter === 'all' || s.subject === filter)
        .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()),
    [sessions, filter],
  )

  return (
    <div className="history">
      <h1>History</h1>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All subjects</option>
        {subjects.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <ul className="history-list">
        {sorted.map((s) => (
          <li key={s.id}>
            <span>{new Date(s.startedAt).toLocaleDateString()}</span>
            <span>{s.subject}</span>
            <span>{formatSeconds(s.durationSec)}</span>
            <span>{s.note}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
