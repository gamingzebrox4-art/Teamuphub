import Team from '../models/Team.js';

export async function listTeams(req, res) {
  const { skill, q } = req.query;
  const filter = {};
  if (skill) filter['roles.skills'] = skill;
  if (q) filter['name'] = { $regex: q, $options: 'i' };
  const teams = await Team.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ teams });
}

export async function createTeam(req, res) {
  const { name, description, roles, tags, imageUrl } = req.body;
  const team = await Team.create({ name, description, roles: roles || [], tags, imageUrl, ownerId: req.user._id, members: [req.user._id] });
  res.status(201).json({ team });
}

export async function getTeam(req, res) {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  res.json({ team });
}

export async function applyToRole(req, res) {
  const { roleId } = req.body;
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  const role = team.roles.id(roleId);
  if (!role) return res.status(404).json({ message: 'Role not found' });
  if (!role.isOpen) return res.status(400).json({ message: 'Role closed' });
  if (!role.applicantIds.includes(req.user._id)) role.applicantIds.push(req.user._id);
  await team.save();
  res.json({ team });
}

export async function approveMember(req, res) {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  if (String(team.ownerId) !== String(req.user._id)) return res.status(403).json({ message: 'Only owner can approve' });
  const role = team.roles.id(req.params.roleId);
  if (!role) return res.status(404).json({ message: 'Role not found' });
  const { userId } = req.body;
  role.memberId = userId;
  role.isOpen = false;
  if (!team.members.includes(userId)) team.members.push(userId);
  await team.save();
  res.json({ team });
}

export async function removeMember(req, res) {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  if (String(team.ownerId) !== String(req.user._id)) return res.status(403).json({ message: 'Only owner can remove' });
  const { userId } = req.params;
  team.members = team.members.filter((m) => String(m) !== String(userId));
  team.roles.forEach((r) => {
    if (String(r.memberId) === String(userId)) {
      r.memberId = undefined;
      r.isOpen = true;
    }
  });
  await team.save();
  res.json({ team });
}