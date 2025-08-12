import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listProjects, createProject, getProject, updateProject } from '../controllers/projectController.js';
import { createBid, listBidsForProject } from '../controllers/bidController.js';

const router = Router();

router.get('/', listProjects);
router.post('/', requireAuth, createProject);
router.get('/:id', getProject);
router.put('/:id', requireAuth, updateProject);
router.get('/:projectId/bids', listBidsForProject);
router.post('/:projectId/bids', requireAuth, createBid);

export default router;