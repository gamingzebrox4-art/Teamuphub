import mongoose from 'mongoose';

const socialSchema = new mongoose.Schema(
  {
    googleId: { type: String },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    bio: String,
    skills: [String],
    avatarUrl: String,
    portfolio: [
      {
        title: String,
        url: String,
      },
    ],
    badges: [String],
    gallery: [String],
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, sparse: true },
    phone: { type: String, unique: true, sparse: true },
    passwordHash: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    social: socialSchema,
    profile: profileSchema,
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);