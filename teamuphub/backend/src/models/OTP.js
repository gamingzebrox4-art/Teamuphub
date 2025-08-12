import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema(
  {
    target: { type: String, required: true }, // email or phone
    purpose: { type: String, enum: ['signup', 'login', 'reset'], required: true },
    codeHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    verified: { type: Boolean, default: false },
    otpSession: { type: String },
  },
  { timestamps: true }
);

otpSchema.index({ target: 1, purpose: 1, createdAt: -1 });

export default mongoose.model('OTP', otpSchema);