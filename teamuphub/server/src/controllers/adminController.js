import { User } from '../models/User.js';
import { Team } from '../models/Team.js';
import { Project } from '../models/Project.js';

export const stats = async (req, res) => {
  const [users, teams, projects] = await Promise.all([
    User.countDocuments(),
    Team.countDocuments(),
    Project.countDocuments(),
  ]);
  res.json({ users, teams, projects });
};