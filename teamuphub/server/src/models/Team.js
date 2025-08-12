import mongoose from 'mongoose';
import { RoleSchema } from './Role.js';

const teamMemberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    roleName: { type: String },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const teamApplicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    roleName: { type: String },
    message: String,
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [teamMemberSchema],
    roles: [RoleSchema],
    tags: [{ type: String }],
    applications: [teamApplicationSchema],
    imageUrl: String,
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Team = mongoose.model('Team', teamSchema);