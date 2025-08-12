import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Team from '../models/Team.js';
import Project from '../models/Project.js';
import Bid from '../models/Bid.js';

dotenv.config();
await connectDB();

async function seed() {
  await User.deleteMany({});
  await Team.deleteMany({});
  await Project.deleteMany({});
  await Bid.deleteMany({});

  const alice = await User.create({ name: 'Alice Doe', email: 'alice@example.com', passwordHash: '$2a$10$wFve1BV3G6QK1tK7Y0M7eu2b7b6y/nk6FxL3W6z1V4o1rA9lJxXjK' }); // password: password123
  const bob = await User.create({ name: 'Bob Smith', email: 'bob@example.com', passwordHash: '$2a$10$wFve1BV3G6QK1tK7Y0M7eu2b7b6y/nk6FxL3W6z1V4o1rA9lJxXjK' });

  const team = await Team.create({
    name: 'Dream Devs',
    description: 'A software dev team',
    ownerId: alice._id,
    members: [alice._id],
    roles: [
      { name: 'Frontend Engineer', skills: ['react', 'css'], isOpen: true },
      { name: 'Backend Engineer', skills: ['node', 'mongodb'], isOpen: true },
    ],
    tags: ['web', 'startup'],
  });

  const project = await Project.create({
    title: 'Landing Page Revamp',
    description: 'Revamp our marketing landing page',
    ownerId: alice._id,
    budgetMin: 500,
    budgetMax: 1500,
    skills: ['react', 'tailwind'],
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  });

  console.log('Seeded users:', alice.email, bob.email);
  console.log('Seeded team:', team.name);
  console.log('Seeded project:', project.title);
  process.exit(0);
}

seed();