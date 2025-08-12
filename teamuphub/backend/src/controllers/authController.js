import crypto from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import { generateOtp, dispatchOtp } from '../utils/otp.js';
import { setTokenCookie, signToken } from '../utils/jwt.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_OAUTH_CLIENT_ID);

export const requestOtp = async (req, res) => {
  const { email, phone } = req.body;
  const channel = email ? 'email' : 'phone';
  const recipient = email || phone;
  if (!recipient) return res.status(400).json({ message: 'Provide email or phone' });

  const { code, hash, expiresAt } = generateOtp();

  let user = await User.findOne(email ? { email } : { phone });
  if (!user) {
    user = await User.create({ email, phone, name: 'New User' });
  }
  user.otpCode = hash;
  user.otpExpiresAt = expiresAt;
  user.otpChannel = channel;
  await user.save();

  await dispatchOtp({ channel, to: recipient, code });

  res.json({ message: 'OTP sent', expiresAt });
};

export const verifyOtp = async (req, res) => {
  const { email, phone, otp, password } = req.body;
  const query = email ? { email } : { phone };
  const user = await User.findOne(query);
  if (!user || !user.otpCode) return res.status(400).json({ message: 'Invalid request' });

  const hash = crypto.createHash('sha256').update(otp).digest('hex');
  if (hash !== user.otpCode || new Date() > user.otpExpiresAt) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }

  if (password) user.password = password;
  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const token = signToken(user._id);
  setTokenCookie(res, token);
  res.json({ user: sanitizeUser(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const match = await user.matchPassword(password);
  if (!match) return res.status(400).json({ message: 'Invalid credentials' });
  const token = signToken(user._id);
  setTokenCookie(res, token);
  res.json({ user: sanitizeUser(user) });
};

export const googleSignIn = async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ message: 'Missing token' });
  const ticket = await googleClient.verifyIdToken({ idToken, audience: process.env.GOOGLE_OAUTH_CLIENT_ID });
  const payload = ticket.getPayload();
  let user = await User.findOne({ email: payload.email });
  if (!user) {
    user = await User.create({
      name: payload.name,
      email: payload.email,
      avatarUrl: payload.picture,
      googleId: payload.sub,
    });
  }
  const token = signToken(user._id);
  setTokenCookie(res, token);
  res.json({ user: sanitizeUser(user) });
};

export const logout = (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
  res.json({ message: 'Logged out' });
};

export const me = async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  avatarUrl: user.avatarUrl,
  isAdmin: user.isAdmin,
  skills: user.skills,
});