import { Project } from '../models/Project.js';

export const listProjects = async (req, res) => {
  const { q, skill, status } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (skill) filter.skills = skill;
  if (status) filter.status = status;
  const projects = await Project.find(filter).populate('owner', 'name avatarUrl');
  res.json(projects);
};

export const createProject = async (req, res) => {
  const project = await Project.create({ ...req.body, owner: req.userId });
  res.status(201).json(project);
};

export const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('owner', 'name avatarUrl');
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

export const updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  Object.assign(project, req.body);
  await project.save();
  res.json(project);
};