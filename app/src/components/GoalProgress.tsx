// app/src/components/GoalProgress.tsx
type Props = {
  label: string
  currentMinutes: number
  goalMinutes: number
}

export function GoalProgress({ label, currentMinutes, goalMinutes }: Props) {
  const pct = goalMinutes > 0 ? Math.min(100, Math.round((currentMinutes / goalMinutes) * 100)) : 0
  return (
    <div className="goal-progress">
      <div className="goal-progress-label">
        <span>{label}</span>
        <span>
          {currentMinutes} / {goalMinutes} min
        </span>
      </div>
      <div className="goal-progress-bar">
        <div className="goal-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
