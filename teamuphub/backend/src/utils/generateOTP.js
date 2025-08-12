import crypto from 'crypto';
import bcrypt from 'bcryptjs';

export function generateNumericOTP(length = 6) {
  const digits = '0123456789';
  let code = '';
  for (let i = 0; i < length; i += 1) {
    code += digits[Math.floor(Math.random() * 10)];
  }
  return code;
}

export async function hashValue(value) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(value, salt);
}

export async function compareValue(value, hash) {
  return bcrypt.compare(value, hash);
}

export function randomToken(bytes = 24) {
  return crypto.randomBytes(bytes).toString('hex');
}