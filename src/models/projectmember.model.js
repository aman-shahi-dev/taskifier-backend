import mongoose, { SchemaTypes } from 'mongoose';
import { AvailableUserRoles, UserRolesEnum } from '../constants/constants.js';

const projectMemberSchema = new mongoose.Schema(
  {
    user: {
      type: SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    project: {
      type: SchemaTypes.ObjectId,
      ref: 'Project',
      required: true,
    },
    role: {
      type: String,
      enum: AvailableUserRoles,
      default: UserRolesEnum.MEMBER,
    },
  },
  {
    timestamps: true,
  },
);

export const ProjectMember =
  mongoose.models.ProjectMember ||
  mongoose.model('ProjectMember', projectMemberSchema);
