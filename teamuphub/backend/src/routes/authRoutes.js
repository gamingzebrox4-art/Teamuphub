import { Router } from 'express';
import { requestOtp, verifyOtp, signup, login, logout, googleSignIn, me, updateMe } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);
router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.post('/google', googleSignIn);
router.get('/me', requireAuth, me);
router.put('/me', requireAuth, updateMe);

export default router;