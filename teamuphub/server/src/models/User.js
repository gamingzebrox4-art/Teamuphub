import mongoose from 'mongoose';

const socialSchema = new mongoose.Schema(
  {
    googleId: { type: String },
  },
  { _id: false }
);

const portfolioItemSchema = new mongoose.Schema(
  {
    title: String,
    url: String,
    imageUrl: String,
    description: String,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, sparse: true },
    phone: { type: String, unique: true, sparse: true },
    passwordHash: { type: String },
    avatarUrl: { type: String },
    headline: { type: String },
    bio: { type: String },
    skills: [{ type: String }],
    badges: [{ type: String }],
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    portfolio: [portfolioItemSchema],
    otpHash: { type: String },
    otpExpiresAt: { type: Date },
    social: socialSchema,
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);