import { Schema, model, Document } from 'mongoose';
import { Role } from '../constants/roles';

export interface IUser extends Document {
  username: string;
  email: string;
  passwordHash: string;
  role: Role;
  interests: string[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(Role), default: Role.USER },
    interests: { type: [String], default: [] }
  },
  { timestamps: true }
);

// Explicit Index for Scenario 1: Aggregation by interests
userSchema.index({ interests: 1 });

export const UserModel = model<IUser>('User', userSchema);