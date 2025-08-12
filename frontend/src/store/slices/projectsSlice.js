import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import axios from 'axios';

// API base URL
const API_URL = '/api/projects';

// Configure axios defaults
axios.defaults.withCredentials = true;

// Entity adapter for normalized projects state
const projectsAdapter = createEntityAdapter({
  selectId: (project) => project._id,
  sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
});

// Initial state
const initialState = projectsAdapter.getInitialState({
  loading: false,
  error: null,
  myProjects: [],
  currentProject: null,
  filters: {
    category: '',
    budgetRange: { min: 0, max: 10000 },
    experienceLevel: '',
    projectType: '', // 'fixed' or 'hourly'
    skills: [],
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

// Fetch all projects with filters
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams({
        page: params.page || 1,
        limit: params.limit || 12,
        ...(params.category && { category: params.category }),
        ...(params.experienceLevel && { experienceLevel: params.experienceLevel }),
        ...(params.projectType && { projectType: params.projectType }),
        ...(params.minBudget && { minBudget: params.minBudget }),
        ...(params.maxBudget && { maxBudget: params.maxBudget }),
        ...(params.skills?.length && { skills: params.skills.join(',') }),
        ...(params.searchTerm && { search: params.searchTerm }),
      });

      const response = await axios.get(`${API_URL}?${queryParams}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch projects'
      );
    }
  }
);

// Fetch my projects
export const fetchMyProjects = createAsyncThunk(
  'projects/fetchMyProjects',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/my-projects`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch my projects'
      );
    }
  }
);

// Fetch project by ID
export const fetchProjectById = createAsyncThunk(
  'projects/fetchProjectById',
  async (projectId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${projectId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch project'
      );
    }
  }
);

// Create new project
export const createProject = createAsyncThunk(
  'projects/createProject',
  async (projectData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, projectData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create project'
      );
    }
  }
);

// Update project
export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async ({ projectId, updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${projectId}`, updates);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update project'
      );
    }
  }
);

// Delete project
export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (projectId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${projectId}`);
      return projectId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete project'
      );
    }
  }
);

// Update project status
export const updateProjectStatus = createAsyncThunk(
  'projects/updateProjectStatus',
  async ({ projectId, status }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${projectId}/status`, { status });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update project status'
      );
    }
  }
);

// Projects slice
const projectsSlice = createSlice({
  name: 'projects',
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
        budgetRange: { min: 0, max: 10000 },
        experienceLevel: '',
        projectType: '',
        skills: [],
        searchTerm: '',
      };
    },
    
    // Set current project
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
    },
    
    // Clear current project
    clearCurrentProject: (state) => {
      state.currentProject = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Projects
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        const { projects, pagination } = action.payload;
        
        if (pagination.page === 1) {
          projectsAdapter.setAll(state, projects);
        } else {
          projectsAdapter.addMany(state, projects);
        }
        
        state.pagination = pagination;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch My Projects
      .addCase(fetchMyProjects.fulfilled, (state, action) => {
        state.myProjects = action.payload.projects;
      })
      
      // Fetch Project by ID
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.currentProject = action.payload.project;
        projectsAdapter.upsertOne(state, action.payload.project);
      })
      
      // Create Project
      .addCase(createProject.fulfilled, (state, action) => {
        const newProject = action.payload.project;
        projectsAdapter.addOne(state, newProject);
        state.myProjects.push(newProject);
      })
      
      // Update Project
      .addCase(updateProject.fulfilled, (state, action) => {
        const updatedProject = action.payload.project;
        projectsAdapter.updateOne(state, {
          id: updatedProject._id,
          changes: updatedProject,
        });
        
        if (state.currentProject && state.currentProject._id === updatedProject._id) {
          state.currentProject = updatedProject;
        }
      })
      
      // Delete Project
      .addCase(deleteProject.fulfilled, (state, action) => {
        const projectId = action.payload;
        projectsAdapter.removeOne(state, projectId);
        state.myProjects = state.myProjects.filter(project => project._id !== projectId);
        
        if (state.currentProject && state.currentProject._id === projectId) {
          state.currentProject = null;
        }
      })
      
      // Update Project Status
      .addCase(updateProjectStatus.fulfilled, (state, action) => {
        const updatedProject = action.payload.project;
        projectsAdapter.updateOne(state, {
          id: updatedProject._id,
          changes: updatedProject,
        });
      });
  },
});

// Export actions
export const {
  clearError,
  setFilters,
  clearFilters,
  setCurrentProject,
  clearCurrentProject,
} = projectsSlice.actions;

// Export selectors
export const {
  selectAll: selectAllProjects,
  selectById: selectProjectById,
  selectIds: selectProjectIds,
} = projectsAdapter.getSelectors((state) => state.projects);

export const selectProjectsState = (state) => state.projects;
export const selectProjectsLoading = (state) => state.projects.loading;
export const selectProjectsError = (state) => state.projects.error;
export const selectMyProjects = (state) => state.projects.myProjects;
export const selectCurrentProject = (state) => state.projects.currentProject;
export const selectProjectFilters = (state) => state.projects.filters;
export const selectProjectsPagination = (state) => state.projects.pagination;

export default projectsSlice.reducer;