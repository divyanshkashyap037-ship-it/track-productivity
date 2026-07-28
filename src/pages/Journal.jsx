import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { saveEntry, deleteEntry } from '../store/slices/journalSlice'

export default function Journal({ onBack }) {
  const dispatch = useDispatch()
  const entries = useSelector(s => s.journal.entries)
  const [selectedId, setSelectedId] = useState(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const today = new Date().toISOString().split('T')[0]

  const handleNew = () => {
    const id = Date.now().toString()
    dispatch(saveEntry({ id, date: today, title: '', content: '' }))
    setSelectedId(id)
    setTitle('')
    setContent('')
  }

  const handleSave = () => {
    if (!selectedId) return
    const entry = entries.find(e => e.id === selectedId)
    dispatch(saveEntry({ id: selectedId, date: entry?.date || today, title, content }))
  }

  const handleSelect = (entry) => {
    setSelectedId(entry.id)
    setTitle(entry.title)
    setContent(entry.content)
  }

  const sorted = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2><i className="ri-book-open-line"></i> Journal</h2>
      </div>
      <div className="feature-body journal-body">
        <div className="journal-sidebar">
          <button className="btn btn-primary btn-sm" onClick={handleNew}><i className="ri-add-line"></i> New Entry</button>
          <div className="journal-list">
            {sorted.map(e => (
              <div key={e.id} className={`journal-entry-item ${selectedId === e.id ? 'active' : ''}`} onClick={() => handleSelect(e)}>
                <div className="journal-entry-date">{new Date(e.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                <div className="journal-entry-title">{e.title || 'Untitled'}</div>
                <button className="journal-entry-delete" onClick={(ev) => { ev.stopPropagation(); dispatch(deleteEntry(e.id)); if (selectedId === e.id) { setSelectedId(null); setTitle(''); setContent('') } }}><i className="ri-delete-bin-line"></i></button>
              </div>
            ))}
            {sorted.length === 0 && <div className="empty-state">No entries yet</div>}
          </div>
        </div>
        <div className="journal-editor">
          {selectedId ? (
            <>
              <input className="journal-title-input" placeholder="Entry title..." value={title} onChange={e => setTitle(e.target.value)} />
              <div className="journal-date-display">{entries.find(e => e.id === selectedId)?.date}</div>
              <textarea className="journal-textarea" placeholder="Write your thoughts..." value={content} onChange={e => setContent(e.target.value)} />
              <button className="btn btn-primary btn-sm" onClick={handleSave}><i className="ri-save-line"></i> Save</button>
            </>
          ) : (
            <div className="empty-state">Select an entry or create a new one</div>
          )}
        </div>
      </div>
    </>
  )
}
