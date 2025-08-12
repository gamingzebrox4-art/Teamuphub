import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const fetchMyProfile = createAsyncThunk('profile/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${API}/profile/me`)
    return data
  } catch (err) {
    return rejectWithValue('Failed to load profile')
  }
})

export const updateMyProfile = createAsyncThunk('profile/updateMe', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.put(`${API}/profile/me`, payload)
    return data
  } catch (err) {
    return rejectWithValue('Failed to update profile')
  }
})

const slice = createSlice({
  name: 'profile',
  initialState: { data: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyProfile.pending, (s) => { s.loading = true; s.error = null })
      .addCase(fetchMyProfile.fulfilled, (s, a) => { s.loading = false; s.data = a.payload })
      .addCase(fetchMyProfile.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(updateMyProfile.fulfilled, (s, a) => { s.data = a.payload })
  }
})

export default slice.reducer