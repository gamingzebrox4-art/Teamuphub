import dotenv from 'dotenv';
import { connectDb } from './config/db.js';
import { User } from './models/User.js';
import { Team } from './models/Team.js';
import { Project } from './models/Project.js';

dotenv.config();

await connectDb();

await Promise.all([User.deleteMany({}), Team.deleteMany({}), Project.deleteMany({})]);

const alice = await User.create({ name: 'Alice', email: 'alice@example.com', skills: ['React', 'Node'], badges: ['Founder'] });
const bob = await User.create({ name: 'Bob', email: 'bob@example.com', skills: ['Design', 'Figma'] });

const team = await Team.create({
  name: 'PixelPirates',
  description: 'Design + Dev team',
  owner: alice._id,
  members: [{ user: alice._id, roleName: 'Owner' }],
  roles: [
    { name: 'Frontend Dev', skills: ['React', 'Tailwind'] },
    { name: 'Designer', skills: ['Figma'] },
  ],
  tags: ['design', 'frontend'],
});

const project = await Project.create({
  title: 'Landing Page Revamp',
  description: 'Modern responsive landing page',
  owner: bob._id,
  skills: ['React', 'Tailwind'],
  budgetMin: 500,
  budgetMax: 1500,
});

console.log('Seeded:', { users: [alice.email, bob.email], team: team.name, project: project.title });
process.exit(0);