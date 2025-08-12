import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios.js'
import { toast } from 'sonner'

export const requestOtpThunk = createAsyncThunk('auth/requestOtp', async ({ target, purpose }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/request-otp', { target, purpose })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const verifyOtpThunk = createAsyncThunk('auth/verifyOtp', async ({ target, purpose, code }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/verify-otp', { target, purpose, code })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const signupWithOtpThunk = createAsyncThunk('auth/signupWithOtp', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/signup', payload)
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const loginThunk = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const logoutThunk = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/logout')
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const meThunk = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me')
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

export const googleSignInThunk = createAsyncThunk('auth/google', async (_, { rejectWithValue }) => {
  try {
    if (!window.google || !import.meta.env.VITE_GOOGLE_CLIENT_ID) throw new Error('Google not configured')
    const token = await new Promise((resolve, reject) => {
      window.google.accounts.id.initialize({ client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID, callback: (resp) => resolve(resp.credential) })
      window.google.accounts.id.prompt((n) => {})
      setTimeout(() => reject(new Error('Google popup blocked or timed out')), 10000)
    })
    const { data } = await api.post('/auth/google', { idToken: token })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || e.message)
  }
})

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  otpSession: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(requestOtpThunk.pending, (s) => { s.loading = true; s.error = null })
      .addCase(requestOtpThunk.fulfilled, (s) => { s.loading = false; toast.success('OTP sent') })
      .addCase(requestOtpThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
      .addCase(verifyOtpThunk.pending, (s) => { s.loading = true; s.error = null })
      .addCase(verifyOtpThunk.fulfilled, (s, a) => { s.loading = false; s.otpSession = a.payload.otpSession; toast.success('OTP verified') })
      .addCase(verifyOtpThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
      .addCase(signupWithOtpThunk.pending, (s) => { s.loading = true; s.error = null })
      .addCase(signupWithOtpThunk.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.isAuthenticated = true; toast.success('Welcome!') })
      .addCase(signupWithOtpThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
      .addCase(loginThunk.pending, (s) => { s.loading = true; s.error = null })
      .addCase(loginThunk.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.isAuthenticated = true; toast.success('Signed in') })
      .addCase(loginThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
      .addCase(meThunk.fulfilled, (s, a) => { s.user = a.payload.user; s.isAuthenticated = true })
      .addCase(logoutThunk.fulfilled, (s) => { s.user = null; s.isAuthenticated = false; s.otpSession = null; toast.success('Logged out') })
      .addCase(googleSignInThunk.fulfilled, (s, a) => { s.user = a.payload.user; s.isAuthenticated = true; s.loading = false; toast.success('Signed in with Google') })
      .addCase(googleSignInThunk.pending, (s) => { s.loading = true })
      .addCase(googleSignInThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; toast.error(a.payload) })
  }
})

export default authSlice.reducer