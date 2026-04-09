import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material';
import { Table } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPatient, fetchPatients } from '../features/patients/patientSlice';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { records, error } = useSelector((state) => state.patients);
  const [form, setForm] = useState({ fullName: '', email: '', age: '', gender: '' });

  useEffect(() => {
    dispatch(fetchPatients());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(addPatient(form));
    setForm({ fullName: '', email: '', age: '', gender: '' });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Patient Management
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Add Patient</Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'grid', gap: 2 }}>
          <TextField
            label="Full Name"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            required
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
          <TextField
            label="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm((prev) => ({ ...prev, age: e.target.value }))}
          />
          <TextField
            label="Gender"
            value={form.gender}
            onChange={(e) => setForm((prev) => ({ ...prev, gender: e.target.value }))}
            placeholder="male/female/other"
          />
          <Button type="submit" variant="contained">
            Save Patient
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Patient List
        </Typography>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {records.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.fullName || patient.full_name}</td>
                <td>{patient.email}</td>
                <td>{patient.age ?? '-'}</td>
                <td>{patient.gender ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Paper>
    </Box>
  );
};

export default DashboardPage;
