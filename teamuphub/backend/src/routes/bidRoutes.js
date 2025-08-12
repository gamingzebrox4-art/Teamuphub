import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { acceptBid, rejectBid, myBids } from '../controllers/bidController.js';

const router = Router();

router.get('/mine', requireAuth, myBids);
router.post('/:id/accept', requireAuth, acceptBid);
router.post('/:id/reject', requireAuth, rejectBid);

export default router;