import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Team from './models/Team.js';
import Role from './models/Role.js';
import Project from './models/Project.js';
import Bid from './models/Bid.js';

dotenv.config();

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Team.deleteMany({}), Role.deleteMany({}), Project.deleteMany({}), Bid.deleteMany({})]);
  const alice = await User.create({ name: 'Alice', email: 'alice@example.com', password: 'password' });
  const bob = await User.create({ name: 'Bob', email: 'bob@example.com', password: 'password' });

  const team = await Team.create({ name: 'Dream Devs', description: 'We build cool apps', owner: alice._id, members: [{ user: alice._id, roleTitle: 'Owner' }] });
  const role = await Role.create({ team: team._id, title: 'Frontend Developer', description: 'React wizard', requiredSkills: ['React', 'Redux'] });
  team.roles = [role._id];
  await team.save();

  const project = await Project.create({
    title: 'Landing Page Revamp',
    description: 'Make it pop',
    owner: alice._id,
    budgetMin: 500,
    budgetMax: 1500,
    skills: ['React', 'CSS'],
  });

  await Bid.create({ project: project._id, bidder: bob._id, amount: 900, message: 'I can deliver in 1 week' });

  // eslint-disable-next-line no-console
  console.log('Seeded sample data');
  await mongoose.connection.close();
};

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});