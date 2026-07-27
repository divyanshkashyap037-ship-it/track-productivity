import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const raw = localStorage.getItem('goals')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const goalsSlice = createSlice({
  name: 'goals',
  initialState: { items: load() },
  reducers: {
    addGoal(state, action) {
      state.items.push({ id: Date.now(), text: action.payload, done: false })
    },
    toggleGoal(state, action) {
      const item = state.items.find(g => g.id === action.payload)
      if (item) item.done = !item.done
    },
    deleteGoal(state, action) {
      state.items = state.items.filter(g => g.id !== action.payload)
    },
    editGoal(state, action) {
      const { id, text } = action.payload
      const item = state.items.find(g => g.id === id)
      if (item) item.text = text
    },
  },
})

export const { addGoal, toggleGoal, deleteGoal, editGoal } = goalsSlice.actions
export default goalsSlice.reducer
