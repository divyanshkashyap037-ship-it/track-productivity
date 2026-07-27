import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const raw = localStorage.getItem('plans')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const plannerSlice = createSlice({
  name: 'planner',
  initialState: { plans: load() },
  reducers: {
    setPlan(state, action) {
      const { hour, text } = action.payload
      state.plans[hour] = text
    },
    clearPlan(state, action) {
      delete state.plans[action.payload]
    },
  },
})

export const { setPlan, clearPlan } = plannerSlice.actions
export default plannerSlice.reducer
