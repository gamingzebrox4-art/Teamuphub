import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { placeBid, listBidsForProject, decideBid, myBids } from '../controllers/bidController.js';

const router = Router();

router.get('/mine', requireAuth, myBids);
router.post('/', requireAuth, placeBid);
router.get('/project/:projectId', requireAuth, listBidsForProject);
router.post('/decide', requireAuth, decideBid);

export default router;