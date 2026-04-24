import mongoose, { Schema, Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  owner_id: string;
  created_at: number;
}

const TeamSchema: Schema = new Schema({
  name: { type: String, required: true },
  owner_id: { type: String, required: true },
  created_at: { type: Number, required: true, default: Date.now }
});

export default mongoose.model<ITeam>('Team', TeamSchema);
