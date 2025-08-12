import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit'
import api from '../api/axios.js'
import { toast } from 'sonner'

const teamsAdapter = createEntityAdapter({ selectId: (t) => t._id || t.id })

export const fetchTeamsThunk = createAsyncThunk('teams/fetch', async (_, { rejectWithValue }) => {
  try { const { data } = await api.get('/teams'); return data.teams } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})
export const createTeamThunk = createAsyncThunk('teams/create', async (payload, { rejectWithValue }) => {
  try { const { data } = await api.post('/teams', payload); return data.team } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})
export const applyRoleThunk = createAsyncThunk('teams/applyRole', async ({ teamId, roleId }, { rejectWithValue }) => {
  try { const { data } = await api.post(`/teams/${teamId}/apply`, { roleId }); return data.team } catch (e) { return rejectWithValue(e.response?.data?.message || e.message) }
})

const slice = createSlice({
  name: 'teams',
  initialState: teamsAdapter.getInitialState({ loading: 'idle', error: null }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeamsThunk.pending, (s) => { s.loading = 'pending' })
      .addCase(fetchTeamsThunk.fulfilled, (s, a) => { s.loading = 'succeeded'; teamsAdapter.setAll(s, a.payload.map(m => ({ ...m, id: m._id }))) })
      .addCase(fetchTeamsThunk.rejected, (s, a) => { s.loading = 'failed'; s.error = a.payload; toast.error(a.payload) })
      .addCase(createTeamThunk.fulfilled, (s, a) => { teamsAdapter.addOne(s, { ...a.payload, id: a.payload._id }); toast.success('Team created') })
      .addCase(applyRoleThunk.pending, (s, a) => { /* optimistic no-op: UI feedback via toast */ })
      .addCase(applyRoleThunk.fulfilled, (s, a) => { teamsAdapter.upsertOne(s, { ...a.payload, id: a.payload._id }); toast.success('Applied to role') })
      .addCase(applyRoleThunk.rejected, (s, a) => { toast.error(a.payload) })
  }
})

export default slice.reducer

export const { selectAll: selectAllTeams, selectById: selectTeamById } = teamsAdapter.getSelectors((s) => s.teams)

export const selectTeamsBySkill = (skill) => createSelector([selectAllTeams], (teams) => teams.filter((t) => t.roles?.some((r) => r.skills?.includes(skill))))