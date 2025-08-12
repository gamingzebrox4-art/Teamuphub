import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createProject, listProjects, getProject } from '../controllers/projectController.js';

const router = express.Router();

router.get('/', listProjects);
router.get('/:id', getProject);
router.post('/', protect, createProject);

export default router;