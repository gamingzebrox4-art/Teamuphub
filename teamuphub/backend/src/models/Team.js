import mongoose from 'mongoose';
import roleSchema from './Role.js';

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    roles: [roleSchema],
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    tags: [String],
    imageUrl: String,
  },
  { timestamps: true }
);

export default mongoose.model('Team', teamSchema);