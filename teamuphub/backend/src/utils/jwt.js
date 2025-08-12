import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signJwt(payload, expiresIn = env.jwtExpiresIn) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn });
}

export function verifyJwt(token) {
  try {
    return jwt.verify(token, env.jwtSecret);
  } catch (e) {
    return null;
  }
}

export function setAuthCookie(res, token) {
  const isProd = env.nodeEnv === 'production';
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookie(res) {
  const isProd = env.nodeEnv === 'production';
  res.cookie('token', '', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 0,
  });
}