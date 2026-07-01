import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { localDataApi } from '../../api/localDataClient';

const initialState = { enquiries: [], followUps: [], courses: [], counsellors: [], settings: {}, status: 'idle', error: null };
export const fetchCrmData = createAsyncThunk('crm/fetchAll', async (_, thunkAPI) => { try { return await localDataApi.getAll(); } catch { return thunkAPI.rejectWithValue('Unable to load CRM data'); } });
export const createRecord = createAsyncThunk('crm/create', async ({ collection, payload }) => ({ collection, record: await localDataApi.create(collection, payload) }));
export const updateRecord = createAsyncThunk('crm/update', async ({ collection, id, payload }) => ({ collection, record: await localDataApi.update(collection, id, payload) }));
export const deleteRecord = createAsyncThunk('crm/delete', async ({ collection, id }) => ({ collection, id: await localDataApi.remove(collection, id) }));
export const saveSettings = createAsyncThunk('crm/settings', async (payload) => localDataApi.updateSettings(payload));

const crmSlice = createSlice({
  name: 'crm', initialState, reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchCrmData.pending, (state) => { state.status = 'loading'; state.error = null; })
    .addCase(fetchCrmData.fulfilled, (state, action) => ({ ...state, ...action.payload, status: 'succeeded', error: null }))
    .addCase(fetchCrmData.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
    .addCase(createRecord.fulfilled, (state, action) => { state[action.payload.collection].unshift(action.payload.record); })
    .addCase(updateRecord.fulfilled, (state, action) => { state[action.payload.collection] = state[action.payload.collection].map((item) => item.id === action.payload.record.id ? action.payload.record : item); })
    .addCase(deleteRecord.fulfilled, (state, action) => { state[action.payload.collection] = state[action.payload.collection].filter((item) => item.id !== action.payload.id); if (action.payload.collection === 'enquiries') state.followUps = state.followUps.filter((item) => item.enquiryId !== action.payload.id); })
    .addCase(saveSettings.fulfilled, (state, action) => { state.settings = action.payload; }),
});
export default crmSlice.reducer;
