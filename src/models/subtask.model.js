import mongoose, { SchemaTypes } from 'mongoose';

const subtaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    task: {
      type: SchemaTypes.ObjectId,
      ref: 'Task',
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const SubTask =
  mongoose.models.SubTask || mongoose.model('SubTask', subtaskSchema);
