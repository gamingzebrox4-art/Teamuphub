import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    skills: [{ type: String }],
  },
  { _id: false }
);

export const RoleSchema = roleSchema;