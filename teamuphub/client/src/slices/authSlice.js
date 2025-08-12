import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const requestOtp = createAsyncThunk('auth/requestOtp', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/auth/request-otp`, payload)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to request OTP')
  }
})

export const verifyOtp = createAsyncThunk('auth/verifyOtp', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/auth/verify-otp`, payload)
    return data.user
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to verify OTP')
  }
})

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/auth/login`, payload)
    return data.user
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed')
  }
})

export const googleLogin = createAsyncThunk('auth/googleLogin', async (credential, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/auth/google`, { credential })
    return data.user
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Google login failed')
  }
})

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${API}/auth/me`)
    return data
  } catch (err) {
    return rejectWithValue(null)
  }
})

const initialState = {
  user: null,
  isAuthenticatedChecked: false,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutClient(state) {
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(requestOtp.pending, (s) => { s.loading = true; s.error = null })
      .addCase(requestOtp.fulfilled, (s) => { s.loading = false })
      .addCase(requestOtp.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(verifyOtp.pending, (s) => { s.loading = true; s.error = null })
      .addCase(verifyOtp.fulfilled, (s, a) => { s.loading = false; s.user = a.payload })
      .addCase(verifyOtp.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(login.pending, (s) => { s.loading = true; s.error = null })
      .addCase(login.fulfilled, (s, a) => { s.loading = false; s.user = a.payload })
      .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(googleLogin.fulfilled, (s, a) => { s.user = a.payload })
      .addCase(fetchMe.fulfilled, (s, a) => { s.user = a.payload; s.isAuthenticatedChecked = true })
      .addCase(fetchMe.rejected, (s) => { s.isAuthenticatedChecked = true })
  }
})

export const { logoutClient } = authSlice.actions
export default authSlice.reducer