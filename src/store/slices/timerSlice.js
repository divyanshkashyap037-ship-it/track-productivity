import { createSlice } from '@reduxjs/toolkit'

const timerSlice = createSlice({
  name: 'timer',
  initialState: { running: false, time: 1500, type: 'Work', duration: 1500, customMode: false },
  reducers: {
    tick(state) {
      if (state.time > 0) state.time--
    },
    setRunning(state, action) {
      state.running = action.payload
    },
    setPreset(state, action) {
      state.running = false
      state.customMode = false
      state.duration = action.payload
      state.time = action.payload
      state.type = 'Work'
    },
    setCustom(state, action) {
      state.running = false
      state.customMode = true
      state.duration = action.payload
      state.time = action.payload
      state.type = 'Work'
    },
    toggleCustomMode(state) {
      state.running = false
      state.customMode = !state.customMode
      state.type = 'Work'
    },
    pause(state) {
      state.running = false
    },
    reset(state) {
      state.running = false
      state.time = state.duration
      state.type = 'Work'
    },
    next(state) {
      state.type = state.type === 'Work' ? 'Break' : 'Work'
      state.time = state.type === 'Work' ? state.duration : 300
      state.running = false
    },
    complete(state) {
      state.running = false
      state.time = 0
    },
  },
})

export const { tick, setRunning, setPreset, setCustom, toggleCustomMode, pause, reset, next, complete } = timerSlice.actions
export default timerSlice.reducer
