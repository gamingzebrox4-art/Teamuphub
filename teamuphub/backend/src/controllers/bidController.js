import Bid from '../models/Bid.js';
import Project from '../models/Project.js';

export async function createBid(req, res) {
  const { amount, message } = req.body;
  const projectId = req.params.projectId;
  const project = await Project.findById(projectId);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (String(project.ownerId) === String(req.user._id)) return res.status(400).json({ message: 'Cannot bid on own project' });
  const bid = await Bid.create({ projectId, bidderId: req.user._id, amount, message });
  res.status(201).json({ bid });
}

export async function listBidsForProject(req, res) {
  const bids = await Bid.find({ projectId: req.params.projectId }).sort({ createdAt: -1 });
  res.json({ bids });
}

export async function myBids(req, res) {
  const bids = await Bid.find({ bidderId: req.user._id }).sort({ createdAt: -1 });
  res.json({ bids });
}

export async function acceptBid(req, res) {
  const bid = await Bid.findById(req.params.id);
  if (!bid) return res.status(404).json({ message: 'Bid not found' });
  const project = await Project.findById(bid.projectId);
  if (!project || String(project.ownerId) !== String(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
  bid.status = 'accepted';
  await bid.save();
  res.json({ bid });
}

export async function rejectBid(req, res) {
  const bid = await Bid.findById(req.params.id);
  if (!bid) return res.status(404).json({ message: 'Bid not found' });
  const project = await Project.findById(bid.projectId);
  if (!project || String(project.ownerId) !== String(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
  bid.status = 'rejected';
  await bid.save();
  res.json({ bid });
}