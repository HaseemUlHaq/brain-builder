import * as mongoose from 'mongoose';
import { Document, Schema } from 'mongoose';

export const jobApplicationSchema = new mongoose.Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'Users' },
    jobId: { type: Schema.Types.ObjectId, required: true, ref: 'Jobs' },
    isApplied: { type: Boolean, default: true },
    isInterviewed: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export interface JobApplication extends Document {
  userId: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  isApplied: Boolean;
  isInterviewed: Boolean;
  isActive: Boolean;
  isDeleted: Boolean;
}

export type JobApplicationType = {
  userId: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  isApplied?: Boolean;
  isInterviewed?: Boolean;
  isActive?: Boolean;
  isDeleted?: Boolean;
};
