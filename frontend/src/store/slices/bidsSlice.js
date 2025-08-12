import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import axios from 'axios';

// API base URL
const API_URL = '/api/bids';

// Configure axios defaults
axios.defaults.withCredentials = true;

// Entity adapter for normalized bids state
const bidsAdapter = createEntityAdapter({
  selectId: (bid) => bid._id,
  sortComparer: (a, b) => new Date(b.submittedAt) - new Date(a.submittedAt),
});

// Initial state
const initialState = bidsAdapter.getInitialState({
  loading: false,
  error: null,
  myBids: [],
  currentBid: null,
  projectBids: [], // Bids for a specific project (for project owners)
});

// Async thunks

// Create new bid
export const createBid = createAsyncThunk(
  'bids/createBid',
  async (bidData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, bidData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create bid'
      );
    }
  }
);

// Fetch my bids
export const fetchMyBids = createAsyncThunk(
  'bids/fetchMyBids',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/my-bids`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch my bids'
      );
    }
  }
);

// Fetch bid by ID
export const fetchBidById = createAsyncThunk(
  'bids/fetchBidById',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${bidId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch bid'
      );
    }
  }
);

// Update bid
export const updateBid = createAsyncThunk(
  'bids/updateBid',
  async ({ bidId, updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${bidId}`, updates);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update bid'
      );
    }
  }
);

// Withdraw bid
export const withdrawBid = createAsyncThunk(
  'bids/withdrawBid',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_URL}/${bidId}`);
      return { bidId, data: response.data };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to withdraw bid'
      );
    }
  }
);

// Accept bid (for project owners)
export const acceptBid = createAsyncThunk(
  'bids/acceptBid',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${bidId}/accept`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to accept bid'
      );
    }
  }
);

// Reject bid (for project owners)
export const rejectBid = createAsyncThunk(
  'bids/rejectBid',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${bidId}/reject`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to reject bid'
      );
    }
  }
);

// Shortlist bid (for project owners)
export const shortlistBid = createAsyncThunk(
  'bids/shortlistBid',
  async (bidId, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${bidId}/shortlist`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to shortlist bid'
      );
    }
  }
);

// Add negotiation message
export const addNegotiation = createAsyncThunk(
  'bids/addNegotiation',
  async ({ bidId, negotiationData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/${bidId}/negotiate`, negotiationData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add negotiation'
      );
    }
  }
);

// Bids slice
const bidsSlice = createSlice({
  name: 'bids',
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Set current bid
    setCurrentBid: (state, action) => {
      state.currentBid = action.payload;
    },
    
    // Clear current bid
    clearCurrentBid: (state) => {
      state.currentBid = null;
    },
    
    // Set project bids (for project owners)
    setProjectBids: (state, action) => {
      state.projectBids = action.payload;
    },
    
    // Optimistic update for bid creation
    optimisticCreateBid: (state, action) => {
      const tempBid = {
        ...action.payload,
        _id: `temp_${Date.now()}`,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
        isOptimistic: true,
      };
      bidsAdapter.addOne(state, tempBid);
      state.myBids.push(tempBid);
    },
    
    // Rollback optimistic update
    rollbackCreateBid: (state, action) => {
      const tempId = action.payload;
      bidsAdapter.removeOne(state, tempId);
      state.myBids = state.myBids.filter(bid => bid._id !== tempId);
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Bid
      .addCase(createBid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBid.fulfilled, (state, action) => {
        state.loading = false;
        const newBid = action.payload.bid;
        
        // Remove optimistic bid if exists
        const optimisticBids = Object.values(state.entities).filter(bid => bid.isOptimistic);
        optimisticBids.forEach(bid => {
          bidsAdapter.removeOne(state, bid._id);
        });
        
        bidsAdapter.addOne(state, newBid);
        state.myBids = state.myBids.filter(bid => !bid.isOptimistic);
        state.myBids.push(newBid);
      })
      .addCase(createBid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        
        // Remove optimistic bids on failure
        const optimisticBids = Object.values(state.entities).filter(bid => bid.isOptimistic);
        optimisticBids.forEach(bid => {
          bidsAdapter.removeOne(state, bid._id);
        });
        state.myBids = state.myBids.filter(bid => !bid.isOptimistic);
      })
      
      // Fetch My Bids
      .addCase(fetchMyBids.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyBids.fulfilled, (state, action) => {
        state.loading = false;
        state.myBids = action.payload.bids;
        bidsAdapter.setMany(state, action.payload.bids);
      })
      .addCase(fetchMyBids.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Bid by ID
      .addCase(fetchBidById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBidById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBid = action.payload.bid;
        bidsAdapter.upsertOne(state, action.payload.bid);
      })
      .addCase(fetchBidById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Bid
      .addCase(updateBid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBid.fulfilled, (state, action) => {
        state.loading = false;
        const updatedBid = action.payload.bid;
        bidsAdapter.updateOne(state, {
          id: updatedBid._id,
          changes: updatedBid,
        });
        
        if (state.currentBid && state.currentBid._id === updatedBid._id) {
          state.currentBid = updatedBid;
        }
        
        // Update in myBids array
        const bidIndex = state.myBids.findIndex(bid => bid._id === updatedBid._id);
        if (bidIndex !== -1) {
          state.myBids[bidIndex] = updatedBid;
        }
      })
      .addCase(updateBid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Withdraw Bid
      .addCase(withdrawBid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(withdrawBid.fulfilled, (state, action) => {
        state.loading = false;
        const { bidId, data } = action.payload;
        const updatedBid = data.bid;
        
        bidsAdapter.updateOne(state, {
          id: bidId,
          changes: updatedBid,
        });
        
        // Update in myBids array
        const bidIndex = state.myBids.findIndex(bid => bid._id === bidId);
        if (bidIndex !== -1) {
          state.myBids[bidIndex] = updatedBid;
        }
      })
      .addCase(withdrawBid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Accept Bid
      .addCase(acceptBid.fulfilled, (state, action) => {
        const updatedBid = action.payload.bid;
        bidsAdapter.updateOne(state, {
          id: updatedBid._id,
          changes: updatedBid,
        });
        
        // Update in projectBids array
        const bidIndex = state.projectBids.findIndex(bid => bid._id === updatedBid._id);
        if (bidIndex !== -1) {
          state.projectBids[bidIndex] = updatedBid;
        }
      })
      
      // Reject Bid
      .addCase(rejectBid.fulfilled, (state, action) => {
        const updatedBid = action.payload.bid;
        bidsAdapter.updateOne(state, {
          id: updatedBid._id,
          changes: updatedBid,
        });
        
        // Update in projectBids array
        const bidIndex = state.projectBids.findIndex(bid => bid._id === updatedBid._id);
        if (bidIndex !== -1) {
          state.projectBids[bidIndex] = updatedBid;
        }
      })
      
      // Shortlist Bid
      .addCase(shortlistBid.fulfilled, (state, action) => {
        const updatedBid = action.payload.bid;
        bidsAdapter.updateOne(state, {
          id: updatedBid._id,
          changes: updatedBid,
        });
        
        // Update in projectBids array
        const bidIndex = state.projectBids.findIndex(bid => bid._id === updatedBid._id);
        if (bidIndex !== -1) {
          state.projectBids[bidIndex] = updatedBid;
        }
      })
      
      // Add Negotiation
      .addCase(addNegotiation.fulfilled, (state, action) => {
        const updatedBid = action.payload.bid;
        bidsAdapter.updateOne(state, {
          id: updatedBid._id,
          changes: updatedBid,
        });
        
        if (state.currentBid && state.currentBid._id === updatedBid._id) {
          state.currentBid = updatedBid;
        }
      });
  },
});

// Export actions
export const {
  clearError,
  setCurrentBid,
  clearCurrentBid,
  setProjectBids,
  optimisticCreateBid,
  rollbackCreateBid,
} = bidsSlice.actions;

// Export selectors
export const {
  selectAll: selectAllBids,
  selectById: selectBidById,
  selectIds: selectBidIds,
} = bidsAdapter.getSelectors((state) => state.bids);

export const selectBidsState = (state) => state.bids;
export const selectBidsLoading = (state) => state.bids.loading;
export const selectBidsError = (state) => state.bids.error;
export const selectMyBids = (state) => state.bids.myBids;
export const selectCurrentBid = (state) => state.bids.currentBid;
export const selectProjectBids = (state) => state.bids.projectBids;

// Memoized selectors
export const selectMyBidsByStatus = (state) => {
  const myBids = selectMyBids(state);
  return {
    submitted: myBids.filter(bid => bid.status === 'submitted'),
    shortlisted: myBids.filter(bid => bid.status === 'shortlisted'),
    accepted: myBids.filter(bid => bid.status === 'accepted'),
    rejected: myBids.filter(bid => bid.status === 'rejected'),
    withdrawn: myBids.filter(bid => bid.status === 'withdrawn'),
  };
};

export default bidsSlice.reducer;