import Project from '../models/Project.js';

export async function listProjects(req, res) {
  const { skill, q, status } = req.query;
  const filter = {};
  if (skill) filter.skills = skill;
  if (status) filter.status = status;
  if (q) filter['title'] = { $regex: q, $options: 'i' };
  const projects = await Project.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ projects });
}

export async function createProject(req, res) {
  const { title, description, budgetMin, budgetMax, skills, deadline, attachments } = req.body;
  const project = await Project.create({ title, description, budgetMin, budgetMax, skills, deadline, attachments, ownerId: req.user._id });
  res.status(201).json({ project });
}

export async function getProject(req, res) {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json({ project });
}

export async function updateProject(req, res) {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (String(project.ownerId) !== String(req.user._id)) return res.status(403).json({ message: 'Only owner can update' });
  const fields = ['title', 'description', 'budgetMin', 'budgetMax', 'skills', 'deadline', 'status', 'attachments'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) project[f] = req.body[f];
  });
  await project.save();
  res.json({ project });
}