import { Bid } from '../models/Bid.js';
import { Project } from '../models/Project.js';

export const placeBid = async (req, res) => {
  const { projectId, amount, message } = req.body;
  const project = await Project.findById(projectId);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.owner.toString() === req.userId) return res.status(400).json({ message: 'Cannot bid on own project' });
  const bid = await Bid.create({ project: projectId, bidder: req.userId, amount, message });
  res.status(201).json(bid);
};

export const listBidsForProject = async (req, res) => {
  const bids = await Bid.find({ project: req.params.projectId }).populate('bidder', 'name avatarUrl');
  res.json(bids);
};

export const decideBid = async (req, res) => {
  const { bidId, decision } = req.body; // accepted/rejected
  const bid = await Bid.findById(bidId).populate('project');
  if (!bid) return res.status(404).json({ message: 'Bid not found' });
  if (bid.project.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  bid.status = decision === 'accepted' ? 'accepted' : 'rejected';
  await bid.save();
  res.json(bid);
};

export const myBids = async (req, res) => {
  const bids = await Bid.find({ bidder: req.userId }).populate('project', 'title');
  res.json(bids);
};