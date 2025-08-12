import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { listProjects, createProject, getProject, updateProject } from '../controllers/projectController.js';

const router = Router();

router.get('/', listProjects);
router.post('/', requireAuth, createProject);
router.get('/:id', getProject);
router.put('/:id', requireAuth, updateProject);

export default router;