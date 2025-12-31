import mongoose, { SchemaTypes } from 'mongoose';
import {
  AvailableTaskStatuses,
  TaskStatusEnum,
} from '../constants/constants.js';

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    project: {
      type: SchemaTypes.ObjectId,
      ref: 'Project',
      required: true,
    },
    assignedTo: {
      type: SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedBy: {
      type: SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: AvailableTaskStatuses,
      default: TaskStatusEnum.TODO,
    },
    attachments: {
      type: [
        {
          url: String,
          mimetype: String,
          size: Number,
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const Task = mongoose.models.Task || mongoose.model('Task', taskSchema);
