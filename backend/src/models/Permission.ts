import mongoose, { Schema, Document } from 'mongoose';

export interface IPermission extends Document {
  team_id: string;
  user_id: string;
  role: string;
}

const PermissionSchema: Schema = new Schema({
  team_id: { type: String, required: true },
  user_id: { type: String, required: true },
  role: { type: String, required: true, enum: ['admin', 'editor', 'viewer'], default: 'viewer' }
});

// Compound unique index for team and user
PermissionSchema.index({ team_id: 1, user_id: 1 }, { unique: true });

export default mongoose.model<IPermission>('Permission', PermissionSchema);
