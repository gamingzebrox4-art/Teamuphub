import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { modal: null, toast: null },
  reducers: {
    openModal(state, action) { state.modal = action.payload; },
    closeModal(state) { state.modal = null; },
    showToast(state, action) { state.toast = action.payload; },
    clearToast(state) { state.toast = null; },
  },
});

export const { openModal, closeModal, showToast, clearToast } = uiSlice.actions;
export default uiSlice.reducer;