import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    skills: [String],
    isOpen: { type: Boolean, default: true },
    applicantIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { _id: true }
);

export default roleSchema;