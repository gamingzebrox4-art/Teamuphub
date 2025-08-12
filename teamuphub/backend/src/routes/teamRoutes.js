import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listTeams, createTeam, getTeam, applyToRole, approveMember, removeMember } from '../controllers/teamController.js';

const router = Router();

router.get('/', listTeams);
router.post('/', requireAuth, createTeam);
router.get('/:id', getTeam);
router.post('/:id/apply', requireAuth, applyToRole);
router.post('/:id/roles/:roleId/approve', requireAuth, approveMember);
router.post('/:id/members/:userId/remove', requireAuth, removeMember);

export default router;