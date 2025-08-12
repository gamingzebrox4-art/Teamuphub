import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit';
import api from '../../utils/axios.js';

const projectsAdapter = createEntityAdapter({ selectId: (p) => p._id, sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) });

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (params, thunkAPI) => {
  try { const { data } = await api.get('/projects', { params }); return data.projects; }
  catch { return thunkAPI.rejectWithValue('Failed to load projects'); }
});

export const fetchProject = createAsyncThunk('projects/fetchOne', async (id, thunkAPI) => {
  try { const { data } = await api.get(`/projects/${id}`); return data.project; }
  catch { return thunkAPI.rejectWithValue('Failed to load project'); }
});

export const createProject = createAsyncThunk('projects/create', async (payload, thunkAPI) => {
  try { const { data } = await api.post('/projects', payload); return data.project; }
  catch (e) { return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to create project'); }
});

const initialState = projectsAdapter.getInitialState({ loading: false, error: null });

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => { state.loading = true; })
      .addCase(fetchProjects.fulfilled, (state, action) => { state.loading = false; projectsAdapter.setAll(state, action.payload); })
      .addCase(fetchProjects.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchProject.fulfilled, (state, action) => { projectsAdapter.upsertOne(state, action.payload); })
      .addCase(createProject.fulfilled, (state, action) => { projectsAdapter.addOne(state, action.payload); });
  },
});

export default projectsSlice.reducer;

export const projectsSelectors = projectsAdapter.getSelectors((state) => state.projects);

export const selectProjectsByDeadline = createSelector(
  [projectsSelectors.selectAll],
  (projects) => [...projects].sort((a, b) => new Date(a.deadline || '2100-01-01') - new Date(b.deadline || '2100-01-01'))
);