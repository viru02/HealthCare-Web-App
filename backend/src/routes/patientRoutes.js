import express from 'express';
import { createPatient, getPatients } from '../controllers/patientController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getPatients);
router.post('/', authenticateToken, createPatient);

export default router;
