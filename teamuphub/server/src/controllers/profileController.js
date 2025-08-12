import { User } from '../models/User.js';

export const getMyProfile = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatarUrl: user.avatarUrl,
    headline: user.headline,
    bio: user.bio,
    skills: user.skills,
    badges: user.badges,
    portfolio: user.portfolio,
  });
};

export const updateMyProfile = async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.userId, updates, { new: true });
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatarUrl: user.avatarUrl,
    headline: user.headline,
    bio: user.bio,
    skills: user.skills,
    badges: user.badges,
    portfolio: user.portfolio,
  });
};