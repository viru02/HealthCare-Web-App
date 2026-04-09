import { pool } from '../config/db.js';

export const getAppointments = async (_req, res) => {
  try {
    const [appointments] = await pool.query(
      `SELECT a.id, p.full_name AS patientName, a.doctor_name AS doctorName, a.appointment_date AS appointmentDate, a.reason
       FROM appointments a
       JOIN patients p ON p.id = a.patient_id
       ORDER BY a.appointment_date DESC`
    );
    return res.json(appointments);
  } catch (error) {
    return res.status(500).json({ message: 'Could not fetch appointments.', error: error.message });
  }
};

export const createAppointment = async (req, res) => {
  const { patientId, doctorName, appointmentDate, reason } = req.body;

  if (!patientId || !doctorName || !appointmentDate) {
    return res.status(400).json({ message: 'patientId, doctorName and appointmentDate are required.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO appointments (patient_id, doctor_name, appointment_date, reason) VALUES (?, ?, ?, ?)',
      [patientId, doctorName, appointmentDate, reason || null]
    );

    return res.status(201).json({ id: result.insertId, patientId, doctorName, appointmentDate, reason });
  } catch (error) {
    return res.status(500).json({ message: 'Could not create appointment.', error: error.message });
  }
};
