import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  feishu_open_id: string;
  name: string;
  avatar?: string;
  created_at: number;
}

const UserSchema: Schema = new Schema({
  feishu_open_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  avatar: { type: String, default: null },
  created_at: { type: Number, required: true, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);
