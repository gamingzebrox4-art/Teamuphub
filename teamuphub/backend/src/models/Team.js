import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    roleTitle: String,
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [teamMemberSchema],
    roles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Role' }],
    tags: [{ type: String }],
    imageUrl: String,
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Team = mongoose.model('Team', teamSchema);
export default Team;