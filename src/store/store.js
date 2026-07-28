import { configureStore } from '@reduxjs/toolkit'
import todosReducer from './slices/todosSlice'
import goalsReducer from './slices/goalsSlice'
import plannerReducer from './slices/plannerSlice'
import timerReducer from './slices/timerSlice'
import themeReducer from './slices/themeSlice'
import weatherReducer from './slices/weatherSlice'
import toastReducer from './slices/toastSlice'
import habitsReducer from './slices/habitsSlice'
import journalReducer from './slices/journalSlice'
import stickyNotesReducer from './slices/stickyNotesSlice'

const persistMiddleware = (store) => (next) => (action) => {
  const result = next(action)
  const state = store.getState()
  try {
    localStorage.setItem('todos', JSON.stringify(state.todos.items))
    localStorage.setItem('goals', JSON.stringify(state.goals.items))
    localStorage.setItem('plans', JSON.stringify(state.planner.plans))
    localStorage.setItem('theme', state.theme.mode)
    localStorage.setItem('habits', JSON.stringify(state.habits.items))
    if (state.weather.location) {
      localStorage.setItem('weatherLoc', JSON.stringify(state.weather.location))
    }
    localStorage.setItem('journals', JSON.stringify(state.journal.entries))
    localStorage.setItem('stickyNotes', JSON.stringify(state.stickyNotes.notes))
  } catch {}
  return result
}

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    goals: goalsReducer,
    planner: plannerReducer,
    timer: timerReducer,
    theme: themeReducer,
    weather: weatherReducer,
    toast: toastReducer,
    habits: habitsReducer,
    journal: journalReducer,
    stickyNotes: stickyNotesReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(persistMiddleware),
})
