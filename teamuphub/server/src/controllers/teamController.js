import { Team } from '../models/Team.js';

export const listTeams = async (req, res) => {
  const { q, tag } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (tag) filter.tags = tag;
  const teams = await Team.find(filter).populate('owner', 'name avatarUrl');
  res.json(teams);
};

export const createTeam = async (req, res) => {
  const { name, description, roles, tags, imageUrl } = req.body;
  const team = await Team.create({ name, description, roles, tags, owner: req.userId, members: [{ user: req.userId, roleName: 'Owner' }], imageUrl });
  res.status(201).json(team);
};

export const getTeam = async (req, res) => {
  const team = await Team.findById(req.params.id).populate('owner', 'name avatarUrl').populate('members.user', 'name avatarUrl');
  if (!team) return res.status(404).json({ message: 'Team not found' });
  res.json(team);
};

export const updateTeam = async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  if (team.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  const { name, description, roles, tags, isOpen, imageUrl } = req.body;
  Object.assign(team, { name, description, roles, tags, isOpen, imageUrl });
  await team.save();
  res.json(team);
};

export const applyToTeam = async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  const { roleName, message } = req.body;
  team.applications.push({ user: req.userId, roleName, message });
  await team.save();
  res.status(201).json({ message: 'Application submitted' });
};

export const decideApplication = async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  if (team.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  const { applicantId, decision } = req.body; // accepted or rejected
  const application = team.applications.find((a) => a.user.toString() === applicantId && a.status === 'pending');
  if (!application) return res.status(404).json({ message: 'Application not found' });
  application.status = decision === 'accepted' ? 'accepted' : 'rejected';
  if (application.status === 'accepted') {
    team.members.push({ user: application.user, roleName: application.roleName });
  }
  await team.save();
  res.json(team);
};

export const myTeams = async (req, res) => {
  const teams = await Team.find({ $or: [{ owner: req.userId }, { 'members.user': req.userId }] });
  res.json(teams);
};