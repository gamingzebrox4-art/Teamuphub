import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// API base URL
const API_URL = '/api/users';

// Configure axios defaults
axios.defaults.withCredentials = true;

// Initial state
const initialState = {
  profile: null,
  loading: false,
  error: null,
  uploadingAvatar: false,
  avatarUploadProgress: 0,
};

// Async thunks

// Get user profile
export const getProfile = createAsyncThunk(
  'profile/getProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/profile`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch profile'
      );
    }
  }
);

// Update user profile
export const updateProfile = createAsyncThunk(
  'profile/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/profile`, profileData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update profile'
      );
    }
  }
);

// Upload avatar
export const uploadAvatar = createAsyncThunk(
  'profile/uploadAvatar',
  async (file, { rejectWithValue, dispatch }) => {
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await axios.post(`${API_URL}/avatar`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          dispatch(setAvatarUploadProgress(progress));
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to upload avatar'
      );
    }
  }
);

// Get user by ID (for viewing other profiles)
export const getUserById = createAsyncThunk(
  'profile/getUserById',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${userId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch user'
      );
    }
  }
);

// Profile slice
const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Set avatar upload progress
    setAvatarUploadProgress: (state, action) => {
      state.avatarUploadProgress = action.payload;
    },
    
    // Update profile field optimistically
    updateProfileField: (state, action) => {
      const { field, value } = action.payload;
      if (state.profile) {
        state.profile[field] = value;
      }
    },
    
    // Add skill optimistically
    addSkill: (state, action) => {
      if (state.profile && state.profile.skills) {
        state.profile.skills.push(action.payload);
      }
    },
    
    // Remove skill optimistically
    removeSkill: (state, action) => {
      if (state.profile && state.profile.skills) {
        state.profile.skills = state.profile.skills.filter(
          skill => skill.name !== action.payload
        );
      }
    },
    
    // Update social links optimistically
    updateSocialLinks: (state, action) => {
      if (state.profile) {
        state.profile.socialLinks = {
          ...state.profile.socialLinks,
          ...action.payload,
        };
      }
    },
    
    // Update preferences
    updatePreferences: (state, action) => {
      if (state.profile) {
        state.profile.preferences = {
          ...state.profile.preferences,
          ...action.payload,
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Profile
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.user;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.user;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Upload Avatar
      .addCase(uploadAvatar.pending, (state) => {
        state.uploadingAvatar = true;
        state.error = null;
        state.avatarUploadProgress = 0;
      })
      .addCase(uploadAvatar.fulfilled, (state, action) => {
        state.uploadingAvatar = false;
        state.avatarUploadProgress = 100;
        if (state.profile) {
          state.profile.avatar = action.payload.avatarUrl;
        }
      })
      .addCase(uploadAvatar.rejected, (state, action) => {
        state.uploadingAvatar = false;
        state.avatarUploadProgress = 0;
        state.error = action.payload;
      })
      
      // Get User by ID
      .addCase(getUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.loading = false;
        // Store in a separate field for viewing other profiles
        state.viewedProfile = action.payload.user;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions
export const {
  clearError,
  setAvatarUploadProgress,
  updateProfileField,
  addSkill,
  removeSkill,
  updateSocialLinks,
  updatePreferences,
} = profileSlice.actions;

// Selectors
export const selectProfile = (state) => state.profile.profile;
export const selectProfileLoading = (state) => state.profile.loading;
export const selectProfileError = (state) => state.profile.error;
export const selectUploadingAvatar = (state) => state.profile.uploadingAvatar;
export const selectAvatarUploadProgress = (state) => state.profile.avatarUploadProgress;
export const selectViewedProfile = (state) => state.profile.viewedProfile;

export default profileSlice.reducer;