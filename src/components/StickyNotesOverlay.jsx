import { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addStickyNote, updateStickyNote, deleteStickyNote, toggleStickyVisibility } from '../store/slices/stickyNotesSlice'

const colors = ['#fef08a', '#bfdbfe', '#bbf7d0', '#fed7aa', '#fecaca', '#e9d5ff', '#fbcfe8']

export default function StickyNotesOverlay() {
  const dispatch = useDispatch()
  const notes = useSelector(s => s.stickyNotes.notes)
  const hidden = useSelector(s => s.stickyNotes.hidden)
  const [placing, setPlacing] = useState(false)
  const [dragging, setDragging] = useState(null)
  const [editing, setEditing] = useState(null)
  const dragRef = useRef({ startX: 0, startY: 0, noteStartX: 0, noteStartY: 0 })

  useEffect(() => {
    if (!placing) return
    const handler = (e) => {
      if (e.target.closest('.sticky-note') || e.target.closest('.sticky-btn') || e.target.closest('.sticky-hide-btn')) return
      const rect = document.querySelector('.app-layout').getBoundingClientRect()
      dispatch(addStickyNote({
        x: e.clientX - rect.left - 120,
        y: e.clientY - rect.top - 40,
        color: colors[Math.floor(Math.random() * colors.length)],
      }))
      setPlacing(false)
    }
    window.addEventListener('click', handler)
    return () => window.removeEventListener('click', handler)
  }, [placing, dispatch])

  const handleMouseDown = (e, note) => {
    if (editing === note.id) return
    setDragging(note.id)
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      noteStartX: note.x,
      noteStartY: note.y,
    }
  }

  useEffect(() => {
    if (!dragging) return
    const handleMouseMove = (e) => {
      const dx = e.clientX - dragRef.current.startX
      const dy = e.clientY - dragRef.current.startY
      dispatch(updateStickyNote({
        id: dragging,
        x: dragRef.current.noteStartX + dx,
        y: dragRef.current.noteStartY + dy,
      }))
    }
    const handleMouseUp = () => setDragging(null)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [dragging, dispatch])

  return (
    <>
      <button
        className={`sticky-btn ${placing ? 'active' : ''}`}
        onClick={() => setPlacing(p => !p)}
        title={placing ? 'Click anywhere to place a sticky note' : 'Add sticky note'}
      >
        <i className="ri-sticky-note-add-line"></i>
      </button>
      <button
        className="sticky-hide-btn"
        onClick={() => dispatch(toggleStickyVisibility())}
        title={hidden ? 'Show sticky notes' : 'Hide sticky notes'}
      >
        <i className={hidden ? 'ri-eye-line' : 'ri-eye-off-line'}></i>
      </button>
      {placing && <div className="sticky-placing-hint">Click anywhere to place a sticky note</div>}
      {!hidden && notes.map(note => (
        <div
          key={note.id}
          className={`sticky-note ${dragging === note.id ? 'dragging' : ''}`}
          style={{ left: note.x, top: note.y, backgroundColor: note.color, zIndex: dragging === note.id ? 9999 : note.zIndex || 1000 }}
          onMouseDown={(e) => handleMouseDown(e, note)}
        >
          <div className="sticky-note-header">
            <button className="sticky-note-delete" onClick={() => dispatch(deleteStickyNote(note.id))}>
              <i className="ri-close-line"></i>
            </button>
          </div>
          {editing === note.id ? (
            <textarea
              className="sticky-note-textarea"
              value={note.text}
              autoFocus
              onBlur={() => setEditing(null)}
              onChange={(e) => dispatch(updateStickyNote({ id: note.id, text: e.target.value }))}
              onKeyDown={(e) => { if (e.key === 'Escape') { e.target.blur() } }}
            />
          ) : (
            <div className="sticky-note-text" onDoubleClick={() => setEditing(note.id)}>
              {note.text}
            </div>
          )}
        </div>
      ))}
    </>
  )
}
