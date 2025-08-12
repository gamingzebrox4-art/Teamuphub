import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'ui',
  initialState: { theme: 'dark', modals: {}, toasts: [] },
  reducers: {
    setTheme(state, action) { state.theme = action.payload },
    openModal(state, action) { state.modals[action.payload] = true },
    closeModal(state, action) { state.modals[action.payload] = false },
    pushToast(state, action) { state.toasts.push(action.payload) },
    removeToast(state, action) { state.toasts = state.toasts.filter((t) => t.id !== action.payload) },
  }
})

export const { setTheme, openModal, closeModal, pushToast, removeToast } = slice.actions
export default slice.reducer