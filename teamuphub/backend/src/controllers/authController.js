import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import OTP from '../models/OTP.js';
import { generateNumericOTP, hashValue, compareValue, randomToken } from '../utils/generateOTP.js';
import { sendMail } from '../config/mailer.js';
import { sendSMS } from '../config/sms.js';
import { signJwt, setAuthCookie, clearAuthCookie } from '../utils/jwt.js';
import { OAuth2Client } from 'google-auth-library';
import { env } from '../config/env.js';

const googleClient = env.googleClientId ? new OAuth2Client(env.googleClientId) : null;

export async function requestOtp(req, res) {
  const { target, purpose } = req.body; // email or phone, purpose: signup/login/reset
  if (!target || !purpose) return res.status(400).json({ message: 'Target and purpose required' });
  const code = generateNumericOTP(6);
  const codeHash = await hashValue(code);
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  await OTP.create({ target, purpose, codeHash, expiresAt });

  if (target.includes('@')) {
    await sendMail({
      to: target,
      subject: `Your TeamUpHub OTP`,
      html: `<p>Your OTP is <b>${code}</b>. It expires in 5 minutes.</p>`,
    });
  } else {
    await sendSMS(target, `Your TeamUpHub OTP is ${code}. Valid 5 minutes.`);
  }
  return res.json({ message: 'OTP sent' });
}

export async function verifyOtp(req, res) {
  const { target, purpose, code } = req.body;
  if (!target || !purpose || !code) return res.status(400).json({ message: 'Missing fields' });
  const record = await OTP.findOne({ target, purpose }).sort({ createdAt: -1 });
  if (!record) return res.status(400).json({ message: 'No OTP request found' });
  if (record.expiresAt < new Date()) return res.status(400).json({ message: 'OTP expired' });
  const ok = await compareValue(code, record.codeHash);
  if (!ok) return res.status(400).json({ message: 'Invalid OTP' });
  record.verified = true;
  record.otpSession = randomToken(24);
  await record.save();
  return res.json({ otpSession: record.otpSession });
}

export async function signup(req, res) {
  const { otpSession, name, email, phone, password } = req.body;
  if (!otpSession || !name || (!email && !phone) || !password)
    return res.status(400).json({ message: 'Missing fields' });
  const record = await OTP.findOne({ otpSession, verified: true }).sort({ createdAt: -1 });
  if (!record) return res.status(400).json({ message: 'Invalid session' });
  if (record.expiresAt < new Date()) return res.status(400).json({ message: 'Session expired' });

  let existing = await User.findOne({ $or: [{ email }, { phone }] });
  if (existing) return res.status(400).json({ message: 'User already exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, passwordHash });
  const token = signJwt({ id: user._id });
  setAuthCookie(res, token);
  return res.json({ user: sanitizeUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash || '');
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  const token = signJwt({ id: user._id });
  setAuthCookie(res, token);
  return res.json({ user: sanitizeUser(user) });
}

export async function logout(req, res) {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
}

export async function googleSignIn(req, res) {
  const { idToken } = req.body;
  if (!googleClient) return res.status(500).json({ message: 'Google not configured' });
  if (!idToken) return res.status(400).json({ message: 'idToken required' });
  const ticket = await googleClient.verifyIdToken({ idToken, audience: env.googleClientId });
  const payload = ticket.getPayload();
  const email = payload.email;
  const name = payload.name || email.split('@')[0];
  const googleId = payload.sub;

  let user = await User.findOne({ $or: [{ email }, { 'social.googleId': googleId }] });
  if (!user) {
    user = await User.create({ name, email, social: { googleId } });
  } else if (!user.social.googleId) {
    user.social.googleId = googleId;
    await user.save();
  }

  const token = signJwt({ id: user._id });
  setAuthCookie(res, token);
  return res.json({ user: sanitizeUser(user) });
}

export async function resetPassword(req, res) {
  const { otpSession, newPassword } = req.body;
  const record = await OTP.findOne({ otpSession, verified: true }).sort({ createdAt: -1 });
  if (!record) return res.status(400).json({ message: 'Invalid session' });
  if (record.expiresAt < new Date()) return res.status(400).json({ message: 'Session expired' });
  const user = await User.findOne({ $or: [{ email: record.target }, { phone: record.target }] });
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.passwordHash = await bcrypt.hash(newPassword, 10);
  await user.save();
  return res.json({ message: 'Password updated' });
}

export async function me(req, res) {
  const user = await User.findById(req.user._id).select('-passwordHash');
  res.json({ user });
}

export async function updateMe(req, res) {
  const { name, profile } = req.body;
  const user = await User.findById(req.user._id);
  if (name) user.name = name;
  if (profile) user.profile = { ...user.profile, ...profile };
  await user.save();
  res.json({ user: sanitizeUser(user) });
}

function sanitizeUser(user) {
  const u = user.toObject();
  delete u.passwordHash;
  return u;
}