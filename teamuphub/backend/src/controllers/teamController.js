import Team from '../models/Team.js';
import Role from '../models/Role.js';

export const createTeam = async (req, res) => {
  const { name, description, tags, roles } = req.body;
  const team = await Team.create({ name, description, tags, owner: req.user._id, members: [{ user: req.user._id, roleTitle: 'Owner' }] });
  if (Array.isArray(roles)) {
    const createdRoles = await Role.insertMany(
      roles.map((r) => ({ team: team._id, title: r.title, description: r.description, requiredSkills: r.requiredSkills || [] }))
    );
    team.roles = createdRoles.map((r) => r._id);
    await team.save();
  }
  res.status(201).json({ team });
};

export const listTeams = async (req, res) => {
  const { q, tag } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (tag) filter.tags = tag;
  const teams = await Team.find(filter).populate('owner', 'name avatarUrl').populate('roles');
  res.json({ teams });
};

export const getTeam = async (req, res) => {
  const team = await Team.findById(req.params.id).populate('owner', 'name avatarUrl').populate({ path: 'roles', populate: { path: 'assignedTo', select: 'name avatarUrl' } });
  if (!team) return res.status(404).json({ message: 'Team not found' });
  res.json({ team });
};

export const applyToRole = async (req, res) => {
  const { roleId } = req.body;
  const role = await Role.findById(roleId);
  if (!role) return res.status(404).json({ message: 'Role not found' });
  if (role.isFilled) return res.status(400).json({ message: 'Role already filled' });
  if (!role.applicants.some((u) => u.toString() === req.user._id.toString())) {
    role.applicants.push(req.user._id);
    await role.save();
  }
  res.json({ role });
};

export const approveApplicant = async (req, res) => {
  const { roleId, userId } = req.body;
  const role = await Role.findById(roleId).populate('team');
  if (!role) return res.status(404).json({ message: 'Role not found' });
  if (role.team.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
  role.assignedTo = userId;
  role.isFilled = true;
  await role.save();
  // add as team member
  const team = await Team.findById(role.team._id);
  if (!team.members.some((m) => m.user.toString() === userId)) {
    team.members.push({ user: userId, roleTitle: role.title });
    await team.save();
  }
  res.json({ role });
};