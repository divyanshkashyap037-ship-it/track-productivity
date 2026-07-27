import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, toggleTodo, toggleImportant, deleteTodo, editTodo, clearDoneTodos, setFilter } from '../store/slices/todosSlice'

export default function TodoList({ onBack }) {
  const dispatch = useDispatch()
  const { items: todos, filter } = useSelector((s) => s.todos)
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const handleAdd = () => {
    const text = input.trim()
    if (!text) return
    dispatch(addTodo(text))
    setInput('')
  }

  const startEdit = (todo) => {
    if (todo.done) return
    setEditingId(todo.id)
    setEditText(todo.text)
  }

  const saveEdit = () => {
    if (editingId === null) return
    const text = editText.trim()
    if (text) dispatch(editTodo({ id: editingId, text }))
    setEditingId(null)
  }

  const remaining = todos.filter((t) => !t.done).length

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Todo List</h2>
      </div>
      <div className="feature-body">
        <div className="input-group">
          <input
            type="text"
            className="input"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            <i className="ri-add-line"></i> Add
          </button>
        </div>

        <div className="filter-bar">
          {['all', 'active', 'done'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => dispatch(setFilter(f))}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {filtered.length === 0 ? (
            <div className="empty-state">No tasks yet.</div>
          ) : (
            filtered.map((t) => (
              <li key={t.id} className={`todo-item ${t.done ? 'done' : ''}`} data-id={t.id}>
                <button
                  className={`todo-check ${t.done ? 'checked' : ''}`}
                  onClick={() => dispatch(toggleTodo(t.id))}
                >
                  {t.done && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>

                {editingId === t.id ? (
                  <input
                    type="text"
                    className="todo-edit-input"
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
                  <span className="todo-text" onDoubleClick={() => startEdit(t)}>{t.text}</span>
                )}

                <button
                  className={`todo-star ${t.important ? 'active' : ''}`}
                  onClick={() => dispatch(toggleImportant(t.id))}
                >
                  <i className="ri-star-line"></i>
                </button>
                <button className="todo-edit-btn" onClick={() => startEdit(t)}>
                  <i className="ri-pencil-line"></i>
                </button>
                <button className="todo-delete" onClick={() => dispatch(deleteTodo(t.id))}>
                  <i className="ri-close-line"></i>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="todo-footer">
          <span>{remaining} of {todos.length} remaining</span>
          <button
            className="btn btn-ghost btn-sm"
            style={{ display: todos.some((t) => t.done) ? '' : 'none' }}
            onClick={() => dispatch(clearDoneTodos())}
          >
            <i className="ri-delete-bin-line"></i> Clear completed
          </button>
        </div>
      </div>
    </>
  )
}
