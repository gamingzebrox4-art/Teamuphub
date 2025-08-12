import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import api from '../../utils/axios.js';

const teamsAdapter = createEntityAdapter({ selectId: (team) => team._id });

export const fetchTeams = createAsyncThunk('teams/fetchAll', async (params, thunkAPI) => {
  try {
    const { data } = await api.get('/teams', { params });
    return data.teams;
  } catch (e) { return thunkAPI.rejectWithValue('Failed to load teams'); }
});

export const fetchTeam = createAsyncThunk('teams/fetchOne', async (id, thunkAPI) => {
  try {
    const { data } = await api.get(`/teams/${id}`);
    return data.team;
  } catch (e) { return thunkAPI.rejectWithValue('Failed to load team'); }
});

export const createTeam = createAsyncThunk('teams/create', async (payload, thunkAPI) => {
  try {
    const { data } = await api.post('/teams', payload);
    return data.team;
  } catch (e) { return thunkAPI.rejectWithValue(e.response?.data?.message || 'Failed to create team'); }
});

export const applyToRole = createAsyncThunk('teams/applyToRole', async ({ teamId, roleId }, thunkAPI) => {
  try {
    const { data } = await api.post('/teams/apply', { roleId });
    return { teamId, role: data.role };
  } catch (e) { return thunkAPI.rejectWithValue('Failed to apply'); }
});

const initialState = teamsAdapter.getInitialState({ loading: false, error: null });

const teamsSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeams.pending, (state) => { state.loading = true; })
      .addCase(fetchTeams.fulfilled, (state, action) => { state.loading = false; teamsAdapter.setAll(state, action.payload); })
      .addCase(fetchTeams.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchTeam.fulfilled, (state, action) => { teamsAdapter.upsertOne(state, action.payload); })
      .addCase(createTeam.fulfilled, (state, action) => { teamsAdapter.addOne(state, action.payload); })
      .addCase(applyToRole.pending, (state, action) => {
        // optimistic: mark role applicant locally
        const { teamId } = action.meta.arg;
        const team = state.entities[teamId];
        if (team) {
          const roleIndex = team.roles.findIndex((r) => r._id === action.meta.arg.roleId);
          if (roleIndex >= 0) {
            const updated = { ...team.roles[roleIndex] };
            updated.optimisticApplied = true;
            team.roles = [...team.roles.slice(0, roleIndex), updated, ...team.roles.slice(roleIndex + 1)];
          }
        }
      })
      .addCase(applyToRole.rejected, (state, action) => {
        const { teamId, roleId } = action.meta.arg;
        const team = state.entities[teamId];
        if (team) {
          const roleIndex = team.roles.findIndex((r) => r._id === roleId);
          if (roleIndex >= 0) {
            const updated = { ...team.roles[roleIndex] };
            delete updated.optimisticApplied;
            team.roles = [...team.roles.slice(0, roleIndex), updated, ...team.roles.slice(roleIndex + 1)];
          }
        }
      })
      .addCase(applyToRole.fulfilled, (state, action) => {
        const { teamId, role } = action.payload;
        const team = state.entities[teamId];
        if (team) {
          const roleIndex = team.roles.findIndex((r) => r._id === role._id);
          if (roleIndex >= 0) {
            team.roles = [...team.roles.slice(0, roleIndex), role, ...team.roles.slice(roleIndex + 1)];
          }
        }
      });
  },
});

export default teamsSlice.reducer;

export const teamsSelectors = teamsAdapter.getSelectors((state) => state.teams);

export const selectTeamsByTag = (tag) => (state) => {
  const all = teamsSelectors.selectAll(state);
  return tag ? all.filter((t) => t.tags?.includes(tag)) : all;
};