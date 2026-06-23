// app/src/components/SessionEnd.tsx
import { useState } from 'react'
import { formatSeconds } from '../lib/format'
import { randomMotivation } from '../lib/motivation'

type Props = {
  subject: string
  durationSec: number
  distractions: number
  onSave: (note: string) => void
}

export function SessionEnd({ subject, durationSec, distractions, onSave }: Props) {
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  if (saved) {
    return (
      <div className="session-end">
        <p className="motivation">{randomMotivation()}</p>
      </div>
    )
  }

  return (
    <div className="session-end">
      <h2>{subject}</h2>
      <p>{formatSeconds(durationSec)} studied</p>
      <p>{distractions} distractions logged</p>
      <textarea
        placeholder="Notes (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button
        onClick={() => {
          onSave(note)
          setSaved(true)
        }}
      >
        Save session
      </button>
    </div>
  )
}
