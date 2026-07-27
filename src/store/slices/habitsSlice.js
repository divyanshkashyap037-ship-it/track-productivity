import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const raw = localStorage.getItem('habits')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const todayStr = () => new Date().toISOString().slice(0, 10)

const habitsSlice = createSlice({
  name: 'habits',
  initialState: { items: load() },
  reducers: {
    addHabit(state, action) {
      state.items.push({
        id: Date.now(),
        name: action.payload,
        logs: [todayStr()],
        createdAt: todayStr(),
      })
    },
    toggleHabitDate(state, action) {
      const { id, date } = action.payload
      const habit = state.items.find((h) => h.id === id)
      if (!habit) return
      const idx = habit.logs.indexOf(date)
      if (idx >= 0) habit.logs.splice(idx, 1)
      else habit.logs.push(date)
    },
    renameHabit(state, action) {
      const { id, name } = action.payload
      const habit = state.items.find((h) => h.id === id)
      if (habit) habit.name = name
    },
    deleteHabit(state, action) {
      state.items = state.items.filter((h) => h.id !== action.payload)
    },
  },
})

export const { addHabit, toggleHabitDate, renameHabit, deleteHabit } = habitsSlice.actions
export default habitsSlice.reducer
