import mongoose, { Schema, Document } from 'mongoose';

export interface IEntry extends Document {
  habitId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  date: Date;
  value?: number;
  completed: boolean;
  notes?: string;
  createdAt: Date;
}

const EntrySchema: Schema = new Schema({
  habitId: { type: Schema.Types.ObjectId, ref: 'Habit', required: true, index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, required: true, index: true },
  value: Number,
  completed: { type: Boolean, default: true },
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

EntrySchema.index({ habitId: 1, date: 1 }, { unique: true });

export const EntryModel = mongoose.model<IEntry>('Entry', EntrySchema);
