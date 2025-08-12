import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/axios.js';

export const requestOtp = createAsyncThunk('auth/requestOtp', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/request-otp', payload);
    return data;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to request OTP');
  }
});

export const verifyOtp = createAsyncThunk('auth/verifyOtp', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/verify-otp', payload);
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to verify OTP');
  }
});

export const login = createAsyncThunk('auth/login', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/login', payload);
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Login failed');
  }
});

export const googleSignIn = createAsyncThunk('auth/google', async (idToken, thunkAPI) => {
  try {
    const { data } = await api.post('/auth/google', { idToken });
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.response?.data?.message || 'Google sign-in failed');
  }
});

export const fetchMe = createAsyncThunk('auth/me', async (_, thunkAPI) => {
  try {
    const { data } = await api.get('/auth/me');
    return data.user;
  } catch (e) {
    return thunkAPI.rejectWithValue(null);
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await api.post('/auth/logout');
  return true;
});

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  otp: { requested: false, expiresAt: null },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(requestOtp.pending, (state) => {
        state.loading = true; state.error = null;
      })
      .addCase(requestOtp.fulfilled, (state, action) => {
        state.loading = false; state.otp.requested = true; state.otp.expiresAt = action.payload.expiresAt;
      })
      .addCase(requestOtp.rejected, (state, action) => {
        state.loading = false; state.error = action.payload;
      })
      .addCase(verifyOtp.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.isAuthenticated = true; state.otp.requested = false;
      })
      .addCase(verifyOtp.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.user = action.payload; state.isAuthenticated = true; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(googleSignIn.fulfilled, (state, action) => { state.user = action.payload; state.isAuthenticated = true; })
      .addCase(fetchMe.fulfilled, (state, action) => { if (action.payload) { state.user = action.payload; state.isAuthenticated = true; } })
      .addCase(logout.fulfilled, (state) => { state.user = null; state.isAuthenticated = false; });
  },
});

export default authSlice.reducer;