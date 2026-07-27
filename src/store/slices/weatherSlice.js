import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const raw = localStorage.getItem('weatherLoc')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const weatherSlice = createSlice({
  name: 'weather',
  initialState: { location: load(), topFetched: false },
  reducers: {
    setLocation(state, action) {
      state.location = action.payload
    },
    markTopFetched(state) {
      state.topFetched = true
    },
    resetTopFetched(state) {
      state.topFetched = false
    },
  },
})

export const { setLocation, markTopFetched, resetTopFetched } = weatherSlice.actions
export default weatherSlice.reducer
