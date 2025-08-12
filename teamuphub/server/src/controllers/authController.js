import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/User.js';
import { generateOtp, hashOtp, sendOtp } from '../utils/sendOtp.js';
import { generateJwt, setAuthCookie, clearAuthCookie } from '../utils/generateTokens.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const requestOtp = async (req, res) => {
  try {
    const { email, phone } = req.body;
    if (!email && !phone) return res.status(400).json({ message: 'Email or phone required' });

    let user = await User.findOne({ $or: [{ email }, { phone }] });
    if (!user) {
      user = await User.create({ name: 'New User', email, phone });
    }

    const otp = generateOtp();
    const otpHash = hashOtp(otp);
    user.otpHash = otpHash;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOtp({ destination: email || phone, otp });

    res.json({ message: 'OTP sent', userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { userId, otp, name, password } = req.body;
    const user = await User.findById(userId);
    if (!user || !user.otpHash) return res.status(400).json({ message: 'Invalid request' });
    if (new Date() > user.otpExpiresAt) return res.status(400).json({ message: 'OTP expired' });

    if (user.otpHash !== hashOtp(otp)) return res.status(400).json({ message: 'Invalid OTP' });

    if (name) user.name = name;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.passwordHash = await bcrypt.hash(password, salt);
    }

    user.otpHash = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    const token = generateJwt(user);
    setAuthCookie(res, token);

    res.json({
      message: 'OTP verified',
      user: { id: user._id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to verify OTP' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = generateJwt(user);
    setAuthCookie(res, token);

    res.json({
      message: 'Logged in',
      user: { id: user._id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};

export const me = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user._id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user' });
  }
};

export const logout = async (req, res) => {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
};

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ message: 'Missing credential' });
    const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();

    let user = await User.findOne({ email: payload.email });
    if (!user) {
      user = await User.create({
        name: payload.name || payload.email.split('@')[0],
        email: payload.email,
        avatarUrl: payload.picture,
        social: { googleId: payload.sub },
      });
    }

    const token = generateJwt(user);
    setAuthCookie(res, token);

    res.json({ message: 'Google login success', user: { id: user._id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Google login failed' });
  }
};