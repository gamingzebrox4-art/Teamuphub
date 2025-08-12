import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import axios from 'axios';

// API base URL
const API_URL = '/api/teams';

// Configure axios defaults
axios.defaults.withCredentials = true;

// Entity adapter for normalized teams state
const teamsAdapter = createEntityAdapter({
  selectId: (team) => team._id,
  sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
});

// Initial state
const initialState = teamsAdapter.getInitialState({
  loading: false,
  error: null,
  myTeams: [],
  searchResults: [],
  currentTeam: null,
  filters: {
    category: '',
    skills: [],
    location: '',
    searchTerm: '',
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },
});

// Async thunks

// Fetch all teams with filters
export const fetchTeams = createAsyncThunk(
  'teams/fetchTeams',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams({
        page: params.page || 1,
        limit: params.limit || 12,
        ...(params.category && { category: params.category }),
        ...(params.skills?.length && { skills: params.skills.join(',') }),
        ...(params.location && { location: params.location }),
        ...(params.searchTerm && { search: params.searchTerm }),
      });

      const response = await axios.get(`${API_URL}?${queryParams}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch teams'
      );
    }
  }
);

// Fetch my teams
export const fetchMyTeams = createAsyncThunk(
  'teams/fetchMyTeams',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/my-teams`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch my teams'
      );
    }
  }
);

// Fetch team by ID
export const fetchTeamById = createAsyncThunk(
  'teams/fetchTeamById',
  async (teamId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${teamId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch team'
      );
    }
  }
);

// Create new team
export const createTeam = createAsyncThunk(
  'teams/createTeam',
  async (teamData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, teamData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create team'
      );
    }
  }
);

// Update team
export const updateTeam = createAsyncThunk(
  'teams/updateTeam',
  async ({ teamId, updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${teamId}`, updates);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update team'
      );
    }
  }
);

// Delete team
export const deleteTeam = createAsyncThunk(
  'teams/deleteTeam',
  async (teamId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${teamId}`);
      return teamId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete team'
      );
    }
  }
);

// Apply to team
export const applyToTeam = createAsyncThunk(
  'teams/applyToTeam',
  async ({ teamId, applicationData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/${teamId}/apply`, applicationData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to apply to team'
      );
    }
  }
);

// Join team (direct join without application)
export const joinTeam = createAsyncThunk(
  'teams/joinTeam',
  async ({ teamId, role }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/${teamId}/join`, { role });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to join team'
      );
    }
  }
);

// Leave team
export const leaveTeam = createAsyncThunk(
  'teams/leaveTeam',
  async (teamId, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/${teamId}/leave`);
      return { teamId, data: response.data };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to leave team'
      );
    }
  }
);

// Fetch team applications (for team owners/managers)
export const fetchTeamApplications = createAsyncThunk(
  'teams/fetchTeamApplications',
  async (teamId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${teamId}/applications`);
      return { teamId, applications: response.data };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch applications'
      );
    }
  }
);

// Review application (accept/reject)
export const reviewApplication = createAsyncThunk(
  'teams/reviewApplication',
  async ({ teamId, applicationId, action, permissions }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/${teamId}/applications/${applicationId}`,
        { action, permissions }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to review application'
      );
    }
  }
);

// Teams slice
const teamsSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Set filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    // Clear filters
    clearFilters: (state) => {
      state.filters = {
        category: '',
        skills: [],
        location: '',
        searchTerm: '',
      };
    },
    
    // Set current team
    setCurrentTeam: (state, action) => {
      state.currentTeam = action.payload;
    },
    
    // Clear current team
    clearCurrentTeam: (state) => {
      state.currentTeam = null;
    },
    
    // Optimistic update for apply to team
    optimisticApplyToTeam: (state, action) => {
      const { teamId } = action.payload;
      const team = state.entities[teamId];
      if (team) {
        // Add optimistic application status
        team.hasApplied = true;
      }
    },
    
    // Rollback optimistic update
    rollbackApplyToTeam: (state, action) => {
      const { teamId } = action.payload;
      const team = state.entities[teamId];
      if (team) {
        team.hasApplied = false;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Teams
      .addCase(fetchTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.loading = false;
        const { teams, pagination } = action.payload;
        
        if (pagination.page === 1) {
          // First page - replace all
          teamsAdapter.setAll(state, teams);
        } else {
          // Subsequent pages - add more
          teamsAdapter.addMany(state, teams);
        }
        
        state.pagination = pagination;
      })
      .addCase(fetchTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch My Teams
      .addCase(fetchMyTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyTeams.fulfilled, (state, action) => {
        state.loading = false;
        state.myTeams = action.payload.teams;
      })
      .addCase(fetchMyTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Team by ID
      .addCase(fetchTeamById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeamById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTeam = action.payload.team;
        teamsAdapter.upsertOne(state, action.payload.team);
      })
      .addCase(fetchTeamById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Create Team
      .addCase(createTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTeam.fulfilled, (state, action) => {
        state.loading = false;
        const newTeam = action.payload.team;
        teamsAdapter.addOne(state, newTeam);
        state.myTeams.push(newTeam);
      })
      .addCase(createTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Team
      .addCase(updateTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTeam.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTeam = action.payload.team;
        teamsAdapter.updateOne(state, {
          id: updatedTeam._id,
          changes: updatedTeam,
        });
        
        if (state.currentTeam && state.currentTeam._id === updatedTeam._id) {
          state.currentTeam = updatedTeam;
        }
      })
      .addCase(updateTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Delete Team
      .addCase(deleteTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTeam.fulfilled, (state, action) => {
        state.loading = false;
        const teamId = action.payload;
        teamsAdapter.removeOne(state, teamId);
        state.myTeams = state.myTeams.filter(team => team._id !== teamId);
        
        if (state.currentTeam && state.currentTeam._id === teamId) {
          state.currentTeam = null;
        }
      })
      .addCase(deleteTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Apply to Team
      .addCase(applyToTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyToTeam.fulfilled, (state, action) => {
        state.loading = false;
        // Update team with application status
        const { teamId } = action.meta.arg;
        const team = state.entities[teamId];
        if (team) {
          team.hasApplied = true;
        }
      })
      .addCase(applyToTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        
        // Rollback optimistic update
        const { teamId } = action.meta.arg;
        const team = state.entities[teamId];
        if (team) {
          team.hasApplied = false;
        }
      })
      
      // Join Team
      .addCase(joinTeam.fulfilled, (state, action) => {
        const updatedTeam = action.payload.team;
        teamsAdapter.updateOne(state, {
          id: updatedTeam._id,
          changes: updatedTeam,
        });
        
        if (!state.myTeams.find(team => team._id === updatedTeam._id)) {
          state.myTeams.push(updatedTeam);
        }
      })
      
      // Leave Team
      .addCase(leaveTeam.fulfilled, (state, action) => {
        const { teamId, data } = action.payload;
        const updatedTeam = data.team;
        
        teamsAdapter.updateOne(state, {
          id: teamId,
          changes: updatedTeam,
        });
        
        state.myTeams = state.myTeams.filter(team => team._id !== teamId);
      });
  },
});

// Export actions
export const {
  clearError,
  setFilters,
  clearFilters,
  setCurrentTeam,
  clearCurrentTeam,
  optimisticApplyToTeam,
  rollbackApplyToTeam,
} = teamsSlice.actions;

// Export selectors
export const {
  selectAll: selectAllTeams,
  selectById: selectTeamById,
  selectIds: selectTeamIds,
} = teamsAdapter.getSelectors((state) => state.teams);

export const selectTeamsState = (state) => state.teams;
export const selectTeamsLoading = (state) => state.teams.loading;
export const selectTeamsError = (state) => state.teams.error;
export const selectMyTeams = (state) => state.teams.myTeams;
export const selectCurrentTeam = (state) => state.teams.currentTeam;
export const selectTeamFilters = (state) => state.teams.filters;
export const selectTeamsPagination = (state) => state.teams.pagination;

// Memoized selectors for filtered teams
export const selectFilteredTeams = (state) => {
  const allTeams = selectAllTeams(state);
  const filters = selectTeamFilters(state);
  
  return allTeams.filter(team => {
    if (filters.category && team.category !== filters.category) return false;
    if (filters.location && !team.location?.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.skills.length > 0) {
      const hasRequiredSkill = filters.skills.some(skill =>
        team.availableRoles.some(role =>
          role.skillsNeeded.some(teamSkill =>
            teamSkill.toLowerCase().includes(skill.toLowerCase())
          )
        )
      );
      if (!hasRequiredSkill) return false;
    }
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesName = team.name.toLowerCase().includes(searchLower);
      const matchesDescription = team.description.toLowerCase().includes(searchLower);
      const matchesTags = team.tags.some(tag => tag.toLowerCase().includes(searchLower));
      if (!matchesName && !matchesDescription && !matchesTags) return false;
    }
    return true;
  });
};

export default teamsSlice.reducer;