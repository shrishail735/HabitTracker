import mongoose, { Schema, Document } from 'mongoose';

export type Frequency = 'daily' | 'weekly' | 'custom';

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  frequency: Frequency;
  // daysOfWeek?: number[];
  category?:string;
  target?: number;
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  currentWeekProgress?: number;
  createdAt: Date;
  history: Date[];
  streak:number;
  weeklyTarget?: number;
}



const HabitSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  description: String,
  category: String,
  frequency: { type: String, enum: ['daily','weekly','custom'], default: 'daily' },
  // daysOfWeek: [Number],
  weeklyTarget: Number,
  currentWeekProgress: Number,
  target: Number,
  startDate: { type: Date, default: () => new Date() },
  endDate: Date,
  history: { type: [Date], default: [] },
streak: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export const HabitModel = mongoose.model<IHabit>('Habit', HabitSchema);
