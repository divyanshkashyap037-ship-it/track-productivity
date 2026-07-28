import { createSlice } from '@reduxjs/toolkit'

function loadStickyNotes() {
  try { return JSON.parse(localStorage.getItem('stickyNotes')) || [] }
  catch { return [] }
}

const stickyNotesSlice = createSlice({
  name: 'stickyNotes',
  initialState: { notes: loadStickyNotes(), hidden: false },
  reducers: {
    addStickyNote(state, action) {
      state.notes.push({ id: Date.now().toString(), text: 'Type here...', color: '#fef08a', ...action.payload })
    },
    updateStickyNote(state, action) {
      const note = state.notes.find(n => n.id === action.payload.id)
      if (note) Object.assign(note, action.payload)
    },
    deleteStickyNote(state, action) {
      state.notes = state.notes.filter(n => n.id !== action.payload)
    },
    toggleStickyVisibility(state) {
      state.hidden = !state.hidden
    },
  },
})

export const { addStickyNote, updateStickyNote, deleteStickyNote, toggleStickyVisibility } = stickyNotesSlice.actions
export default stickyNotesSlice.reducer
