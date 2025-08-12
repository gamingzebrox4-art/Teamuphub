import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/axios.js';

export const fetchMyBids = createAsyncThunk('bids/fetchMine', async () => {
  const { data } = await api.get('/bids/me');
  return data.bids;
});

export const placeBid = createAsyncThunk('bids/place', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/bids', payload);
    return data.bid;
  } catch (e) { return thunkAPI.rejectWithValue('Failed to place bid'); }
});

export const setBidStatus = createAsyncThunk('bids/status', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/bids/status', payload);
    return data.bid;
  } catch (e) { return thunkAPI.rejectWithValue('Failed to update bid'); }
});

const bidsSlice = createSlice({
  name: 'bids',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyBids.fulfilled, (state, action) => { state.items = action.payload; })
      .addCase(placeBid.pending, (state, action) => {
        // optimistic add
        const { projectId, amount, message } = action.meta.arg;
        state.items.push({ _id: `temp-${Date.now()}`, project: projectId, amount, message, status: 'PENDING', optimistic: true });
      })
      .addCase(placeBid.rejected, (state, action) => {
        // rollback optimistic
        state.items = state.items.filter((b) => !b.optimistic);
        state.error = action.payload;
      })
      .addCase(placeBid.fulfilled, (state, action) => {
        state.items = state.items.filter((b) => !b.optimistic);
        state.items.push(action.payload);
      })
      .addCase(setBidStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((b) => b._id === action.payload._id);
        if (idx >= 0) state.items[idx] = action.payload;
      });
  },
});

export default bidsSlice.reducer;