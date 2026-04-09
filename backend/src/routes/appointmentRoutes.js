import express from 'express';
import { createAppointment, getAppointments } from '../controllers/appointmentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getAppointments);
router.post('/', authenticateToken, createAppointment);

export default router;
