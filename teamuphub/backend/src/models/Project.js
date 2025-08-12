import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    budgetMin: Number,
    budgetMax: Number,
    skills: [String],
    deadline: Date,
    status: { type: String, enum: ['open', 'in_progress', 'completed', 'cancelled'], default: 'open' },
    attachments: [String],
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);