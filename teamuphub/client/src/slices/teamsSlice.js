import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const teamsAdapter = createEntityAdapter({
  selectId: (t) => t._id,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
})

export const fetchTeams = createAsyncThunk('teams/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${API}/teams`, { params })
    return data
  } catch (err) {
    return rejectWithValue('Failed to fetch teams')
  }
})

export const createTeam = createAsyncThunk('teams/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/teams`, payload)
    return data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create team')
  }
})

export const applyToTeam = createAsyncThunk('teams/apply', async ({ teamId, roleName, message }, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${API}/teams/${teamId}/apply`, { roleName, message })
    return { teamId, roleName, message }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to apply')
  }
})

const slice = createSlice({
  name: 'teams',
  initialState: teamsAdapter.getInitialState({ loading: false, error: null }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeams.pending, (s) => { s.loading = true; s.error = null })
      .addCase(fetchTeams.fulfilled, (s, a) => { s.loading = false; teamsAdapter.setAll(s, a.payload) })
      .addCase(fetchTeams.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(createTeam.fulfilled, (s, a) => { teamsAdapter.addOne(s, a.payload) })
      .addCase(applyToTeam.pending, (s, a) => {
        const { teamId } = a.meta.arg
        const team = s.entities[teamId]
        if (team) {
          team.optimisticApplied = true
        }
      })
      .addCase(applyToTeam.rejected, (s, a) => {
        const { teamId } = a.meta.arg
        const team = s.entities[teamId]
        if (team) {
          team.optimisticApplied = false
        }
        s.error = a.payload
      })
      .addCase(applyToTeam.fulfilled, (s, a) => {
        const { teamId } = a.payload
        const team = s.entities[teamId]
        if (team) {
          team.optimisticApplied = false
          team.hasApplied = true
        }
      })
  }
})

export default slice.reducer

export const teamsSelectors = teamsAdapter.getSelectors((state) => state.teams)
export const selectTeamsByTag = (tag) => createSelector(teamsSelectors.selectAll, (teams) => teams.filter((t) => t.tags?.includes(tag)))