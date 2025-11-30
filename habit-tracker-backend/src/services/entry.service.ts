import { EntryModel } from '../models/entry.model';
import { toUTCDateMidnight } from '../utils/date';
import mongoose from 'mongoose';

export class EntryService {
  static async upsertEntry(userId: string, habitId: string, date: string | Date, value?: number, completed = true, notes?: string) {
    const d = toUTCDateMidnight(date);
    const filter = { habitId: new mongoose.Types.ObjectId(habitId), date: d };
    const update = {
      habitId: new mongoose.Types.ObjectId(habitId),
      userId: new mongoose.Types.ObjectId(userId),
      date: d,
      value,
      completed,
      notes,
      createdAt: new Date()
    };
    return await EntryModel.findOneAndUpdate(filter, update, { upsert: true, new: true, setDefaultsOnInsert: true });
  }

  static async getEntriesForRange(userId: string, habitId: string, start: Date, end: Date) {
    const s = toUTCDateMidnight(start);
    const e = toUTCDateMidnight(end);
    return await EntryModel.find({
      habitId: new mongoose.Types.ObjectId(habitId),
      userId: new mongoose.Types.ObjectId(userId),
      date: { $gte: s, $lte: e }
    }).lean();
  }

  static async deleteEntry(userId: string, habitId: string, entryId: string) {
    return await EntryModel.deleteOne({ _id: entryId, userId, habitId });
  }
}
