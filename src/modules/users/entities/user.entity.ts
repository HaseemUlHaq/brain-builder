import { v4 as uuidv4 } from 'uuid';
import * as mongoose from 'mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { type } from 'os';
export const userSchema = new mongoose.Schema({
  name: { type: String, required: false },
  email: { type: String, required: true },
  password: { type: String, required: false },
  provider: { type: String, required: false },
  providerId: { type: String, required: false },
  isVerified: { type: Boolean, required: false, default: false },
  isRecruiter: { type: Boolean, required: false, default: true },
  company: { type: String, required: false },
  designation: { type: String, required: false },
});
userSchema.pre('save', async function (next) {
  this.id = uuidv4();
  if (this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

export interface Users extends Document {
  name: string;
  email: string;
  password: string;
  provider: string;
  providerId: string;
  isVerified: boolean;
  designation: string;
  company: string;
  isRecruiter: boolean;
}

export type UsersType = {
  name?: String;
  email: String;
  password?: String;
  provider?: String;
  providerId?: String;
  designation?: String;
  company?: String;
  isRecruiter?: Boolean;
  isVerified?: Boolean;
};
