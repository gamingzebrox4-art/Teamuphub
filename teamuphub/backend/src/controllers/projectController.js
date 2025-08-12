import Project from '../models/Project.js';
import Bid from '../models/Bid.js';

export const createProject = async (req, res) => {
  const { title, description, budgetMin, budgetMax, skills, deadline } = req.body;
  const project = await Project.create({
    title,
    description,
    owner: req.user._id,
    budgetMin,
    budgetMax,
    skills,
    deadline,
  });
  res.status(201).json({ project });
};

export const listProjects = async (req, res) => {
  const { q, skill } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (skill) filter.skills = skill;
  const projects = await Project.find(filter).populate('owner', 'name avatarUrl');
  res.json({ projects });
};

export const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('owner', 'name avatarUrl');
  if (!project) return res.status(404).json({ message: 'Project not found' });
  const bids = await Bid.find({ project: project._id }).populate('bidder', 'name avatarUrl');
  res.json({ project, bids });
};