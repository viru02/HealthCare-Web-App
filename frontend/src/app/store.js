import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import patientReducer from '../features/patients/patientSlice';
import crmReducer from '../features/crm/crmSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    patients: patientReducer,
    crm: crmReducer,
  },
});
