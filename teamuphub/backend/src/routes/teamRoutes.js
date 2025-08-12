import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createTeam, listTeams, getTeam, applyToRole, approveApplicant } from '../controllers/teamController.js';

const router = express.Router();

router.get('/', listTeams);
router.get('/:id', getTeam);
router.post('/', protect, createTeam);
router.post('/apply', protect, applyToRole);
router.post('/approve', protect, approveApplicant);

export default router;