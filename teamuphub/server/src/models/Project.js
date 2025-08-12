import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skills: [{ type: String }],
    budgetMin: Number,
    budgetMax: Number,
    deadline: Date,
    status: { type: String, enum: ['open', 'in_progress', 'completed', 'closed'], default: 'open' },
    attachments: [{ type: String }],
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);