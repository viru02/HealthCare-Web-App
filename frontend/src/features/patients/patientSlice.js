import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/client';

const initialState = {
  records: [],
  status: 'idle',
  error: null,
};

export const fetchPatients = createAsyncThunk('patients/fetchPatients', async (_, thunkAPI) => {
  try {
    const response = await api.get('/patients');
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Fetch failed');
  }
});

export const addPatient = createAsyncThunk('patients/addPatient', async (payload, thunkAPI) => {
  try {
    const response = await api.post('/patients', payload);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Create failed');
  }
});

const patientSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPatients.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPatients.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.records = action.payload;
      })
      .addCase(fetchPatients.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addPatient.fulfilled, (state, action) => {
        state.records.unshift(action.payload);
      });
  },
});

export default patientSlice.reducer;
