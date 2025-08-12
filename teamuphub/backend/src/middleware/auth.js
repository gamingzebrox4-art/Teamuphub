import { verifyJwt } from '../utils/jwt.js';
import User from '../models/User.js';

export async function requireAuth(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  const payload = verifyJwt(token);
  if (!payload) return res.status(401).json({ message: 'Invalid token' });
  const user = await User.findById(payload.id).select('-passwordHash');
  if (!user) return res.status(401).json({ message: 'User not found' });
  req.user = user;
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Admin only' });
}