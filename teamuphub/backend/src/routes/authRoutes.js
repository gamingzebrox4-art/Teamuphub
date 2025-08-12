import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { requestOtp, verifyOtp, login, googleSignIn, logout, me } from '../controllers/authController.js';

const router = express.Router();

router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.post('/google', googleSignIn);
router.post('/logout', logout);
router.get('/me', protect, me);

export default router;