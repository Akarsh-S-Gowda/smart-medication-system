import express from 'express';
import { getMedications, addMedication, deleteMedication, toggleTaken } from '../controllers/reminderController.js';

const router = express.Router();

router.get('/', getMedications);
router.post('/', addMedication);
router.delete('/:id', deleteMedication);
router.put('/:id/toggle', toggleTaken);

export default router;