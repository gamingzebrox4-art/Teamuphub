import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const projectsAdapter = createEntityAdapter({ selectId: (p) => p._id })

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${API}/projects`, { params })
    return data
  } catch (err) {
    return rejectWithValue('Failed to fetch projects')
  }
})

export const createProject = createAsyncThunk('projects/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/projects`, payload)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create project')
  }
})

export const placeBid = createAsyncThunk('projects/placeBid', async ({ projectId, amount, message }, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/bids`, { projectId, amount, message })
    return { projectId, bid: data }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to place bid')
  }
})

const slice = createSlice({
  name: 'projects',
  initialState: projectsAdapter.getInitialState({ loading: false, error: null }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (s) => { s.loading = true; s.error = null })
      .addCase(fetchProjects.fulfilled, (s, a) => { s.loading = false; projectsAdapter.setAll(s, a.payload) })
      .addCase(fetchProjects.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(createProject.fulfilled, (s, a) => { projectsAdapter.addOne(s, a.payload) })
      .addCase(placeBid.pending, (s, a) => {
        const { projectId, amount, message } = a.meta.arg
        const project = s.entities[projectId]
        if (project) {
          project.optimisticBid = { amount, message }
        }
      })
      .addCase(placeBid.rejected, (s, a) => {
        const { projectId } = a.meta.arg
        const project = s.entities[projectId]
        if (project) {
          project.optimisticBid = null
        }
        s.error = a.payload
      })
      .addCase(placeBid.fulfilled, (s, a) => {
        const { projectId, bid } = a.payload
        const project = s.entities[projectId]
        if (project) {
          project.optimisticBid = null
          project.lastBid = bid
        }
      })
  }
})

export default slice.reducer

export const projectsSelectors = projectsAdapter.getSelectors((state) => state.projects)
export const selectProjectsByDeadline = createSelector(projectsSelectors.selectAll, (projects) =>
  [...projects].sort((a, b) => new Date(a.deadline || 0) - new Date(b.deadline || 0))
)