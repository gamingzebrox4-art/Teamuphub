import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit'
import api from '../api/axios.js'
import { toast } from 'sonner'

export const placeBidThunk = createAsyncThunk('bids/place', async ({ projectId, amount, message }, { rejectWithValue }) => {
  try { const { data } = await api.post(`/projects/${projectId}/bids`, { amount, message }); return data.bid } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})

const slice = createSlice({
  name: 'bids',
  initialState: { items: [], loading: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeBidThunk.pending, (s, a) => {
        const temp = { _id: nanoid(), projectId: a.meta.arg.projectId, amount: a.meta.arg.amount, message: a.meta.arg.message, status: 'pending', optimistic: true }
        s.items.unshift(temp)
        toast.info('Placing bid...')
      })
      .addCase(placeBidThunk.fulfilled, (s, a) => {
        const idx = s.items.findIndex((i) => i.optimistic && i.projectId === a.payload.projectId)
        if (idx >= 0) s.items[idx] = a.payload
        else s.items.unshift(a.payload)
        toast.success('Bid placed')
      })
      .addCase(placeBidThunk.rejected, (s, a) => {
        s.items = s.items.filter((i) => !i.optimistic)
        toast.error(a.payload)
      })
  }
})

export default slice.reducer