import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addGoal, toggleGoal, deleteGoal, editGoal } from '../store/slices/goalsSlice'

export default function Goals({ onBack }) {
  const dispatch = useDispatch()
  const goals = useSelector((s) => s.goals.items)
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const done = goals.filter((g) => g.done).length
  const pct = goals.length > 0 ? Math.round((done / goals.length) * 100) : 0

  const handleAdd = () => {
    const text = input.trim()
    if (!text) return
    dispatch(addGoal(text))
    setInput('')
  }

  const startEdit = (goal) => {
    if (goal.done) return
    setEditingId(goal.id)
    setEditText(goal.text)
  }

  const saveEdit = () => {
    if (editingId === null) return
    const text = editText.trim()
    if (text) dispatch(editGoal({ id: editingId, text }))
    setEditingId(null)
  }

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Daily Goals</h2>
      </div>
      <div className="feature-body">
        <div className="input-group">
          <input
            type="text"
            className="input"
            placeholder="Set a goal for today..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            <i className="ri-add-line"></i> Add
          </button>
        </div>

        <div className="goals-progress">
          <div className="goals-progress-header">
            <span>Progress</span>
            <span>{done} of {goals.length} completed</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }}></div>
          </div>
        </div>

        <ul className="goals-list">
          {goals.length === 0 ? (
            <div className="empty-state">No goals yet. What do you want to achieve today?</div>
          ) : (
            goals.map((g) => (
              <li key={g.id} className={`goal-item ${g.done ? 'done' : ''}`}>
                <button
                  className={`goal-check ${g.done ? 'checked' : ''}`}
                  onClick={() => dispatch(toggleGoal(g.id))}
                >
                  {g.done && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>

                {editingId === g.id ? (
                  <input
                    type="text"
                    className="goal-edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit()
                      if (e.key === 'Escape') setEditingId(null)
                    }}
                    onBlur={saveEdit}
                    autoFocus
                  />
                ) : (
                  <span className="goal-text" onDoubleClick={() => startEdit(g)}>{g.text}</span>
                )}

                <button className="goal-edit-btn" onClick={() => startEdit(g)}>
                  <i className="ri-pencil-line"></i>
                </button>
                <button className="goal-delete" onClick={() => dispatch(deleteGoal(g.id))}>
                  <i className="ri-close-line"></i>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  )
}
