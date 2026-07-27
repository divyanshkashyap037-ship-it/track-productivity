import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const raw = localStorage.getItem('todos')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: load(), filter: 'all' },
  reducers: {
    addTodo(state, action) {
      state.items.push({ id: Date.now(), text: action.payload, done: false, important: false })
    },
    toggleTodo(state, action) {
      const item = state.items.find(t => t.id === action.payload)
      if (item) item.done = !item.done
    },
    toggleImportant(state, action) {
      const item = state.items.find(t => t.id === action.payload)
      if (item) item.important = !item.important
    },
    deleteTodo(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
    },
    editTodo(state, action) {
      const { id, text } = action.payload
      const item = state.items.find(t => t.id === id)
      if (item) item.text = text
    },
    clearDoneTodos(state) {
      state.items = state.items.filter(t => !t.done)
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
  },
})

export const { addTodo, toggleTodo, toggleImportant, deleteTodo, editTodo, clearDoneTodos, setFilter } = todosSlice.actions
export default todosSlice.reducer
