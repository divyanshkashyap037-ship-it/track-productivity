import { createSlice } from '@reduxjs/toolkit'

function loadJournals() {
  try { return JSON.parse(localStorage.getItem('journals')) || [] }
  catch { return [] }
}

const journalSlice = createSlice({
  name: 'journal',
  initialState: { entries: loadJournals() },
  reducers: {
    saveEntry(state, action) {
      const { id, date, title, content } = action.payload
      const idx = state.entries.findIndex(e => e.id === id)
      if (idx >= 0) {
        state.entries[idx] = { ...state.entries[idx], title, content, updatedAt: new Date().toISOString() }
      } else {
        state.entries.push({ id, date, title, content, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
      }
    },
    deleteEntry(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload)
    },
  },
})

export const { saveEntry, deleteEntry } = journalSlice.actions
export default journalSlice.reducer
