import crypto from 'crypto';

export const generateOtp = () => {
  return ('' + Math.floor(100000 + Math.random() * 900000)).slice(0, 6);
};

export const hashOtp = (otp) => {
  return crypto.createHash('sha256').update(otp).digest('hex');
};

export const sendOtp = async ({ destination, otp }) => {
  // Placeholder: integrate with SMS/email provider using env SMTP settings
  console.log(`Sending OTP ${otp} to ${destination}`);
  return true;
};