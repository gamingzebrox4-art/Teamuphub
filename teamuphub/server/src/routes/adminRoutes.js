import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';
import { stats } from '../controllers/adminController.js';

const router = Router();

router.get('/stats', requireAuth, requireAdmin, stats);

export default router;