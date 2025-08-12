import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/axios.js';

export const fetchMyProfile = createAsyncThunk('profile/fetch', async (_, thunkAPI) => {
  try {
    const { data } = await api.get('/users/me');
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to load profile');
  }
});

export const updateMyProfile = createAsyncThunk('profile/update', async (payload, thunkAPI) => {
  try {
    const { data } = await api.put('/users/me', payload);
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to update profile');
  }
});

const profileSlice = createSlice({
  name: 'profile',
  initialState: { data: null, loading: false, error: null, preferences: { theme: 'dark' } },
  reducers: {
    setTheme(state, action) { state.preferences.theme = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyProfile.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchMyProfile.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
      .addCase(fetchMyProfile.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(updateMyProfile.fulfilled, (state, action) => { state.data = action.payload; });
  },
});

export const { setTheme } = profileSlice.actions;
export default profileSlice.reducer;