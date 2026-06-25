// app/src/components/Dashboard.tsx
import { bySubject, last14DaysSeries, streak, totalsForRange } from '../lib/stats'
import type { Session, Goals } from '../lib/storage'
import { Chart } from './Chart'
import { GoalProgress } from './GoalProgress'

type Props = {
  sessions: Session[]
  goals: Goals
}

function startOfWeek(d: Date): Date {
  const copy = new Date(d)
  const day = copy.getDay()
  const diff = (day + 6) % 7 // Monday start
  copy.setDate(copy.getDate() - diff)
  return copy
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

export function Dashboard({ sessions, goals }: Props) {
  const today = new Date()
  const weekStart = startOfWeek(today)
  const monthStart = startOfMonth(today)

  const todayMin = Math.round(totalsForRange(sessions, today, today) / 60)
  const weekMin = Math.round(totalsForRange(sessions, weekStart, today) / 60)
  const monthMin = Math.round(totalsForRange(sessions, monthStart, today) / 60)
  const subjectBreakdown = bySubject(sessions, weekStart, today)
  const series = last14DaysSeries(sessions, today)
  const currentStreak = streak(sessions, today)

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stat-row">
        <div className="stat-card"><span>{todayMin}</span><label>min today</label></div>
        <div className="stat-card"><span>{weekMin}</span><label>min this week</label></div>
        <div className="stat-card"><span>{monthMin}</span><label>min this month</label></div>
        <div className="stat-card"><span>{currentStreak}</span><label>day streak</label></div>
      </div>

      <GoalProgress label="Today's goal" currentMinutes={todayMin} goalMinutes={goals.dailyMinutes} />
      <GoalProgress label="This week's goal" currentMinutes={weekMin} goalMinutes={goals.weeklyMinutes} />

      <h2>Last 14 days</h2>
      <Chart series={series} />

      <h2>This week by subject</h2>
      <ul className="subject-breakdown">
        {Object.entries(subjectBreakdown).map(([subject, minutes]) => (
          <li key={subject}>
            <span>{subject}</span>
            <span>{minutes} min</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
