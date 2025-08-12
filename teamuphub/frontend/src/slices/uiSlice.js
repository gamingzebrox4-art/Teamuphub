import { createSlice } from '@reduxjs/toolkit'

const initialTheme = (localStorage.getItem('theme') || 'light')
if (initialTheme === 'dark') document.documentElement.classList.add('dark')

const uiSlice = createSlice({
  name: 'ui',
  initialState: { theme: initialTheme, modals: {} },
  reducers: {
    setTheme(state, action) { state.theme = action.payload; localStorage.setItem('theme', action.payload) },
    openModal(state, action) { state.modals[action.payload] = true },
    closeModal(state, action) { state.modals[action.payload] = false },
  }
})

export const { setTheme, openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer