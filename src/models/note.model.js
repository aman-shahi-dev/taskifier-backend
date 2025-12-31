import mongoose, { SchemaTypes } from 'mongoose';

const projectNoteSchema = new mongoose.Schema(
  {
    project: {
      type: SchemaTypes.ObjectId,
      ref: 'Project',
      required: true,
    },
    createdBy: {
      type: SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const ProjectNote =
  mongoose.models.ProjectNote ||
  mongoose.model('ProjectNote', projectNoteSchema);
