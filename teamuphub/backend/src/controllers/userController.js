import User from '../models/User.js';

export const updateProfile = async (req, res) => {
  const updates = (({ name, bio, skills, social, avatarUrl }) => ({ name, bio, skills, social, avatarUrl }))(req.body);
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
  res.json({ user: sanitizeUser(user) });
};

export const getProfile = async (req, res) => {
  const user = await User.findById(req.params.userId || req.user._id).select('-password -otpCode');
  res.json({ user });
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  avatarUrl: user.avatarUrl,
  isAdmin: user.isAdmin,
  skills: user.skills,
});