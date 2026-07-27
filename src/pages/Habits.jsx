import { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addHabit, toggleHabitDate, renameHabit, deleteHabit } from '../store/slices/habitsSlice'

export default function Habits({ onBack }) {
  const dispatch = useDispatch()
  const habits = useSelector((s) => s.habits.items)
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')

  const today = new Date()

  const days = useMemo(() =>
    Array.from({ length: 21 }, (_, i) => {
      const d = new Date(today)
      d.setDate(d.getDate() - (20 - i))
      return d.toISOString().slice(0, 10)
    }), [])

  const dayNames = days.map((d) => {
    const dt = new Date(d + 'T12:00:00')
    return dt.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)
  })

  const dayLabels = days.map((d) => {
    const dt = new Date(d + 'T12:00:00')
    return dt.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })
  })

  const getStreak = (logs) => {
    let streak = 0
    const d = new Date(today)
    while (logs.includes(d.toISOString().slice(0, 10))) {
      streak++
      d.setDate(d.getDate() - 1)
    }
    return streak
  }

  const getLongestStreak = (logs) => {
    if (!logs.length) return 0
    const sorted = [...logs].sort()
    let best = 1, cur = 1
    for (let i = 1; i < sorted.length; i++) {
      const prev = new Date(sorted[i - 1] + 'T12:00:00')
      const curD = new Date(sorted[i] + 'T12:00:00')
      const diff = (curD - prev) / 86400000
      if (diff === 1) cur++
      else { best = Math.max(best, cur); cur = 1 }
    }
    return Math.max(best, cur)
  }

  const handleAdd = () => {
    const name = input.trim()
    if (!name) return
    dispatch(addHabit(name))
    setInput('')
  }

  const startEdit = (habit) => {
    setEditingId(habit.id)
    setEditName(habit.name)
  }

  const saveEdit = () => {
    if (editingId === null) return
    const name = editName.trim()
    if (name) dispatch(renameHabit({ id: editingId, name }))
    setEditingId(null)
  }

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Habit Tracker</h2>
      </div>
      <div className="feature-body">
        <div className="input-group">
          <input
            type="text"
            className="input"
            placeholder="New habit..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            <i className="ri-add-line"></i> Add
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="empty-state">No habits yet. Start tracking one!</div>
        ) : (
          <div className="habits-list">
            {habits.map((habit) => {
              const streak = getStreak(habit.logs)
              const longest = getLongestStreak(habit.logs)
              const pct = Math.round((habit.logs.length / days.length) * 100)

              return (
                <div key={habit.id} className="habit-card">
                  <div className="habit-card-header">
                    {editingId === habit.id ? (
                      <input
                        type="text"
                        className="habit-edit-input"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit()
                          if (e.key === 'Escape') setEditingId(null)
                        }}
                        onBlur={saveEdit}
                        autoFocus
                      />
                    ) : (
                      <span className="habit-name" onDoubleClick={() => startEdit(habit)}>
                        {habit.name}
                      </span>
                    )}
                    <div className="habit-actions">
                      <button className="habit-streak-badge" title="Current streak">
                        <i className="ri-fire-line"></i> {streak}
                      </button>
                      <button className="habit-edit-btn" onClick={() => startEdit(habit)}>
                        <i className="ri-pencil-line"></i>
                      </button>
                      <button className="habit-delete-btn" onClick={() => dispatch(deleteHabit(habit.id))}>
                        <i className="ri-close-line"></i>
                      </button>
                    </div>
                  </div>

                  <div className="habit-grid-wrap">
                    <div className="habit-grid-header">
                      {days.map((date, i) => (
                        <span key={date} className={`habit-day-label ${date === days[days.length - 1] ? 'today-label' : ''}`}>
                          {dayNames[i]}
                        </span>
                      ))}
                    </div>
                    <div className="habit-grid">
                      {days.map((date, i) => {
                        const checked = habit.logs.includes(date)
                        const isToday = date === days[days.length - 1]
                        return (
                          <button
                            key={date}
                            className={`habit-day ${checked ? 'checked' : ''} ${isToday ? 'today' : ''}`}
                            onClick={() => dispatch(toggleHabitDate({ id: habit.id, date }))}
                            title={`${dayLabels[i]}${checked ? ' ✓' : ''}`}
                          />
                        )
                      })}
                    </div>
                  </div>

                  <div className="habit-stats">
                    <div className="habit-stat">
                      <span className="habit-stat-value">{pct}%</span>
                      <span className="habit-stat-label">completion</span>
                    </div>
                    <div className="habit-stat">
                      <span className="habit-stat-value">{streak}</span>
                      <span className="habit-stat-label">current streak</span>
                    </div>
                    <div className="habit-stat">
                      <span className="habit-stat-value">{longest}</span>
                      <span className="habit-stat-label">best streak</span>
                    </div>
                    <div className="habit-stat">
                      <span className="habit-stat-value">{habit.logs.length}</span>
                      <span className="habit-stat-label">of {days.length}</span>
                    </div>
                  </div>

                  <div className="habit-mini-bar">
                    <div className="habit-mini-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
