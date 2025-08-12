import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, unique: true, sparse: true, lowercase: true },
    phone: { type: String, unique: true, sparse: true },
    password: { type: String },
    avatarUrl: { type: String },
    bio: { type: String },
    skills: [{ type: String }],
    portfolio: [{ title: String, url: String }],
    badges: [{ type: String }],
    social: {
      github: String,
      twitter: String,
      linkedin: String,
      website: String,
    },
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
    isAdmin: { type: Boolean, default: false },

    // OTP for signup/login
    otpCode: { type: String },
    otpExpiresAt: { type: Date },
    otpChannel: { type: String, enum: ['email', 'phone'] },

    googleId: { type: String },
  },
  { timestamps: true }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  if (!this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);
export default User;