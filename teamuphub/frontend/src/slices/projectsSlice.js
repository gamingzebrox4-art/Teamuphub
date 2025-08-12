import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit'
import api from '../api/axios.js'
import { toast } from 'sonner'

const projectsAdapter = createEntityAdapter({ selectId: (p) => p._id || p.id })

export const fetchProjectsThunk = createAsyncThunk('projects/fetch', async (_, { rejectWithValue }) => {
  try { const { data } = await api.get('/projects'); return data.projects } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})
export const createProjectThunk = createAsyncThunk('projects/create', async (payload, { rejectWithValue }) => {
  try { const { data } = await api.post('/projects', payload); return data.project } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})

const slice = createSlice({
  name: 'projects',
  initialState: projectsAdapter.getInitialState({ loading: 'idle', error: null }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsThunk.pending, (s) => { s.loading = 'pending' })
      .addCase(fetchProjectsThunk.fulfilled, (s, a) => { s.loading = 'succeeded'; projectsAdapter.setAll(s, a.payload.map(m => ({ ...m, id: m._id }))) })
      .addCase(fetchProjectsThunk.rejected, (s, a) => { s.loading = 'failed'; s.error = a.payload; toast.error(a.payload) })
      .addCase(createProjectThunk.fulfilled, (s, a) => { projectsAdapter.addOne(s, { ...a.payload, id: a.payload._id }); toast.success('Project posted') })
  }
})

export default slice.reducer

export const { selectAll: selectAllProjects, selectById: selectProjectById } = projectsAdapter.getSelectors((s) => s.projects)

export const selectProjectsByDeadline = createSelector([selectAllProjects], (projects) =>
  [...projects].sort((a, b) => new Date(a.deadline || 0) - new Date(b.deadline || 0))
)