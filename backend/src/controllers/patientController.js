import { pool } from '../config/db.js';

export const getPatients = async (_req, res) => {
  try {
    const [patients] = await pool.query('SELECT id, full_name, email, age, gender FROM patients ORDER BY id DESC');
    return res.json(patients);
  } catch (error) {
    return res.status(500).json({ message: 'Could not fetch patients.', error: error.message });
  }
};

export const createPatient = async (req, res) => {
  const { fullName, email, age, gender } = req.body;

  if (!fullName || !email) {
    return res.status(400).json({ message: 'fullName and email are required.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO patients (full_name, email, age, gender) VALUES (?, ?, ?, ?)',
      [fullName, email, age || null, gender || null]
    );

    return res.status(201).json({ id: result.insertId, fullName, email, age, gender });
  } catch (error) {
    return res.status(500).json({ message: 'Could not create patient.', error: error.message });
  }
};
