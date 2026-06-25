// app/src/components/Settings.tsx
import type { Settings as SettingsType, Goals } from '../lib/storage'

type Props = {
  settings: SettingsType
  goals: Goals
  onUpdateSettings: (patch: Partial<SettingsType>) => void
  onUpdateGoals: (patch: Partial<Goals>) => void
}

export function Settings({ settings, goals, onUpdateSettings, onUpdateGoals }: Props) {
  return (
    <div className="settings">
      <h1>Settings</h1>

      <section>
        <h2>Pomodoro</h2>
        <label>
          Work minutes
          <input
            type="number"
            min={1}
            value={settings.pomodoroWorkMin}
            onChange={(e) => onUpdateSettings({ pomodoroWorkMin: Number(e.target.value) })}
          />
        </label>
        <label>
          Break minutes
          <input
            type="number"
            min={1}
            value={settings.pomodoroBreakMin}
            onChange={(e) => onUpdateSettings({ pomodoroBreakMin: Number(e.target.value) })}
          />
        </label>
      </section>

      <section>
        <h2>Goals</h2>
        <label>
          Daily goal (minutes)
          <input
            type="number"
            min={0}
            value={goals.dailyMinutes}
            onChange={(e) => onUpdateGoals({ dailyMinutes: Number(e.target.value) })}
          />
        </label>
        <label>
          Weekly goal (minutes)
          <input
            type="number"
            min={0}
            value={goals.weeklyMinutes}
            onChange={(e) => onUpdateGoals({ weeklyMinutes: Number(e.target.value) })}
          />
        </label>
      </section>

      <section>
        <h2>Appearance</h2>
        <label>
          <input
            type="checkbox"
            checked={settings.theme === 'dark'}
            onChange={(e) => onUpdateSettings({ theme: e.target.checked ? 'dark' : 'light' })}
          />
          Dark mode
        </label>
        <label>
          <input
            type="checkbox"
            checked={settings.soundOn}
            onChange={(e) => onUpdateSettings({ soundOn: e.target.checked })}
          />
          Sound on interval end
        </label>
      </section>
    </div>
  )
}
