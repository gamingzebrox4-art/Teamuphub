import crypto from 'crypto';
import otpGenerator from 'otp-generator';
import { sendEmail } from './sendEmail.js';

export const generateOtp = () => {
  const code = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false, alphabets: false });
  const hash = crypto.createHash('sha256').update(code).digest('hex');
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  return { code, hash, expiresAt };
};

export const dispatchOtp = async ({ channel, to, code }) => {
  if (channel === 'email') {
    await sendEmail({ to, subject: 'Your TeamUpHub OTP Code', text: `Your OTP is ${code}` });
  } else {
    // You can integrate with Twilio here in real setup
    // eslint-disable-next-line no-console
    console.log(`SMS OTP to ${to}: ${code}`);
  }
};