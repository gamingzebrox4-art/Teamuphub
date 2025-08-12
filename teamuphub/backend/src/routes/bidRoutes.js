import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { placeBid, updateBidStatus, myBids } from '../controllers/bidController.js';

const router = express.Router();

router.get('/me', protect, myBids);
router.post('/', protect, placeBid);
router.post('/status', protect, updateBidStatus);

export default router;