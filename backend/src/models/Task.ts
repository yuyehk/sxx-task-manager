import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  team_id: string;
  creator_id: string;
  assignee_id?: string;
  title: string;
  quadrant: number;
  status: number;
  due_date?: number;
  tags: string[];
  sync_version: number;
  is_deleted: boolean;
}

const TaskSchema: Schema = new Schema({
  team_id: { type: String, required: true },
  creator_id: { type: String, required: true },
  assignee_id: { type: String, default: null },
  title: { type: String, required: true },
  quadrant: { type: Number, required: true, default: 4 },
  status: { type: Number, required: true, default: 0 },
  due_date: { type: Number, default: null },
  tags: { type: [String], default: [] },
  sync_version: { type: Number, required: true, default: Date.now },
  is_deleted: { type: Boolean, required: true, default: false }
}, { timestamps: true });

export default mongoose.model<ITask>('Task', TaskSchema);
