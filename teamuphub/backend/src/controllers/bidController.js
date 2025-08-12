import Bid from '../models/Bid.js';
import Project from '../models/Project.js';

export const placeBid = async (req, res) => {
  const { projectId, amount, message } = req.body;
  const project = await Project.findById(projectId);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.owner.toString() === req.user._id.toString()) return res.status(400).json({ message: 'Cannot bid on own project' });
  const bid = await Bid.create({ project: projectId, bidder: req.user._id, amount, message });
  res.status(201).json({ bid });
};

export const updateBidStatus = async (req, res) => {
  const { bidId, status } = req.body; // ACCEPTED or REJECTED
  const bid = await Bid.findById(bidId).populate('project');
  if (!bid) return res.status(404).json({ message: 'Bid not found' });
  if (bid.project.owner.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
  bid.status = status;
  await bid.save();
  res.json({ bid });
};

export const myBids = async (req, res) => {
  const bids = await Bid.find({ bidder: req.user._id }).populate('project', 'title');
  res.json({ bids });
};