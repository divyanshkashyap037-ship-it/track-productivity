import { useState, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { fetchWeatherFull, fetchRandomQuote, wmoEmoji, wmoText } from '../api'

const getStreak = (logs) => {
  let streak = 0
  const d = new Date()
  while (logs.includes(d.toISOString().slice(0, 10))) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

export default function Dashboard({ onNavigate }) {
  const todos = useSelector((s) => s.todos.items)
  const goals = useSelector((s) => s.goals.items)
  const plans = useSelector((s) => s.planner.plans)
  const timer = useSelector((s) => s.timer)
  const location = useSelector((s) => s.weather.location)
  const habits = useSelector((s) => s.habits.items)

  const [quote, setQuote] = useState(null)
  const [weather, setWeather] = useState(null)
  const [dashTimerLabel, setDashTimerLabel] = useState('')

  const hour = new Date().getHours()
  const greeting = (hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening') + "! Let's be productive."

  const todoPending = todos.filter((t) => !t.done).length
  const todoDone = todos.filter((t) => t.done).length
  const important = todos.filter((t) => t.important && !t.done).length
  const goalDone = goals.filter((g) => g.done).length
  const planEntries = Object.values(plans).filter((v) => v && v.trim()).length
  const goalPct = goals.length > 0 ? Math.round((goalDone / goals.length) * 100) : 0
  const habitStreaks = habits.map((h) => getStreak(h.logs))
  const bestStreak = habitStreaks.length > 0 ? Math.max(...habitStreaks) : 0

  const recentTodos = [...todos].reverse().slice(0, 5)

  const updateTimerLabel = useCallback(() => {
    const t = timer
    if (t.running) setDashTimerLabel(`${t.type}: ${fmtTime(t.time)} \u25B6`)
    else if (t.time < t.duration) setDashTimerLabel(`${t.type}: ${fmtTime(t.time)} \u23F8`)
    else setDashTimerLabel('Start a timer')
  }, [timer])

  useEffect(() => {
    fetchRandomQuote().then(setQuote)
    const lat = location?.lat ?? 51.5
    const lon = location?.lon ?? -0.12
    fetchWeatherFull(lat, lon).then(setWeather).catch(() => {})
  }, [location])

  useEffect(() => {
    updateTimerLabel()
    const id = setInterval(updateTimerLabel, 1000)
    return () => clearInterval(id)
  }, [updateTimerLabel])

  return (
    <div className="dashboard">
      <div className="dash-header">
        <h1>Dashboard</h1>
        <p>{greeting}</p>
      </div>

      <div className="analytics-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Pending Tasks</span><i className="ri-file-list-3-line"></i>
          </div>
          <div className="stat-value">{todoPending}</div>
          <div className="stat-sub">{important} marked important</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Completed</span><i className="ri-check-double-line"></i>
          </div>
          <div className="stat-value">{todoDone}</div>
          <div className="stat-sub">of {todos.length} tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Goals</span><i className="ri-flag-line"></i>
          </div>
          <div className="stat-value">{goalDone}/{goals.length}</div>
          <div className="stat-sub">{goals.length - goalDone} remaining</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Planner</span><i className="ri-calendar-check-line"></i>
          </div>
          <div className="stat-value">{planEntries}</div>
          <div className="stat-sub">slots filled</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Habits</span><i className="ri-checkbox-multiple-line"></i>
          </div>
          <div className="stat-value">{habits.length}</div>
          <div className="stat-sub">Best streak: {bestStreak}d</div>
        </div>
      </div>

      <div className="dash-row">
        <div className="dash-card-large">
          <h3><i className="ri-timer-2-line"></i> Timer Status</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-heading)' }}>
              <i className="ri-timer-2-line"></i> {dashTimerLabel}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('pomodoro')}>
              Open <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="dash-row two-col">
        <div className="dash-card-large">
          <h3><i className="ri-flag-line"></i> Goals Progress</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-heading)' }}>{goalPct}%</span>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{goalDone}/{goals.length} completed</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${goalPct}%` }}></div>
          </div>
          {goals.length === 0 && (
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 12 }}>No goals set yet.</p>
          )}
        </div>
        <div className="dash-card-large">
          <h3><i className="ri-checkbox-line"></i> Recent Tasks</h3>
          {recentTodos.length === 0 ? (
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>No tasks yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {recentTodos.map((t) => (
                <li key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <span style={{
                    width: 16, height: 16, borderRadius: '50%',
                    border: `2px solid ${t.done ? '#10b981' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    background: t.done ? '#10b981' : 'transparent'
                  }}>
                    {t.done && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  <span style={{
                    flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    color: t.done ? 'var(--text-secondary)' : 'var(--text-heading)',
                    textDecoration: t.done ? 'line-through' : 'none'
                  }}>{t.text}</span>
                  {t.important && !t.done && <i className="ri-star-fill" style={{ color: '#f59e0b' }}></i>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="dash-row two-col">
        <div className="dash-card-large">
          <h3><i className="ri-quill-pen-line"></i> Daily Inspiration</h3>
          {quote ? (
            <>
              <p style={{ fontSize: 14, color: 'var(--text-heading)', lineHeight: 1.6 }}>
                &ldquo;{quote.quote}&rdquo;
              </p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>
                &mdash; {quote.author}
              </p>
            </>
          ) : (
            <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              <i className="ri-loader-4-line"></i> Loading...
            </span>
          )}
        </div>
        <div className="dash-card-large">
          <h3><i className="ri-cloud-line"></i> Weather</h3>
          {weather?.current ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 32 }}>{wmoEmoji(weather.current.weathercode)}</span>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-heading)' }}>
                    {Math.round(weather.current.temperature_2m)}&deg;C
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {wmoText(weather.current.weathercode)}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>
                <div>Humidity: {weather.current.relativehumidity_2m}%</div>
                <div>Wind: {Math.round(weather.current.windspeed_10m)} km/h</div>
              </div>
            </div>
          ) : (
            <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              <i className="ri-loader-4-line"></i> Loading...
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function fmtTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
