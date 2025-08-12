import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { updateProfile, getProfile } from '../controllers/userController.js';

const router = express.Router();

router.get('/me', protect, getProfile);
router.put('/me', protect, updateProfile);
router.get('/:userId', protect, getProfile);

export default router;