import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const fetchMyBids = createAsyncThunk('bids/fetchMine', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${API}/bids/mine`)
    return data
  } catch (err) {
    return rejectWithValue('Failed to fetch bids')
  }
})

const slice = createSlice({
  name: 'bids',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyBids.pending, (s) => { s.loading = true; s.error = null })
      .addCase(fetchMyBids.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(fetchMyBids.rejected, (s, a) => { s.loading = false; s.error = a.payload })
  }
})

export default slice.reducer