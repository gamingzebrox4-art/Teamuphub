import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { listTeams, createTeam, getTeam, updateTeam, applyToTeam, decideApplication, myTeams } from '../controllers/teamController.js';

const router = Router();

router.get('/', listTeams);
router.get('/mine', requireAuth, myTeams);
router.post('/', requireAuth, createTeam);
router.get('/:id', getTeam);
router.put('/:id', requireAuth, updateTeam);
router.post('/:id/apply', requireAuth, applyToTeam);
router.post('/:id/decide', requireAuth, decideApplication);

export default router;