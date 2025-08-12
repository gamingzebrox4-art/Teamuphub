import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    budgetMin: Number,
    budgetMax: Number,
    skills: [{ type: String }],
    deadline: Date,
    status: { type: String, enum: ['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'], default: 'OPEN' },
    images: [String],
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;