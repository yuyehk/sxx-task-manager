import mongoose, { Schema, Document } from 'mongoose';

export interface IReminder extends Document {
  task_id: string;
  notify_time: number;
  type: string;
  status: string;
}

const ReminderSchema: Schema = new Schema({
  task_id: { type: String, required: true },
  notify_time: { type: Number, required: true },
  type: { type: String, required: true, enum: ['feishu_bot', 'local_push'], default: 'feishu_bot' },
  status: { type: String, required: true, enum: ['pending', 'sent', 'cancelled'], default: 'pending' }
});

export default mongoose.model<IReminder>('Reminder', ReminderSchema);
