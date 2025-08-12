import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios.js'
import { toast } from 'sonner'

export const updateProfileThunk = createAsyncThunk('profile/update', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.put('/auth/me', payload)
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

const profileSlice = createSlice({
  name: 'profile',
  initialState: { loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateProfileThunk.pending, (s) => { s.loading = true; s.error = null })
      .addCase(updateProfileThunk.fulfilled, (s, a) => { s.loading = false; toast.success('Profile updated') })
      .addCase(updateProfileThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
  }
})

export default profileSlice.reducer