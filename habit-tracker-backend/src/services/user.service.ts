import { UserModel } from '../models/user.model';
import { EntryModel } from '../models/entry.model';
import { jsonToCSV } from '../utils/csv';
import mongoose from 'mongoose';
import { toUTCDateMidnight } from '../utils/date';
import { HabitService } from './habit.service';

export class UserService {
  static async updateProfile(userId: string, data: Partial<any>) {
    return await UserModel.findByIdAndUpdate(userId, data, { new: true }).select('-passwordHash');
  }

  static async getProfile(userId: string) {
    return await UserModel.findById(userId).select('-passwordHash');
  }

  static async exportEntriesCSV(userId: string, habitId:string, start: string, end: string) {
    // const s = toUTCDateMidnight(start);
    // const e = toUTCDateMidnight(end);
    const entries = await HabitService.getEntries(habitId, start ,end,userId);
    const rows = entries.map((r:any)=>({
      date: toUTCDateMidnight(r.date).toISOString().slice(0,10),
      habitId: habitId,
      value: r.Name ?? '',
      completed: r.completed,
    }));
    return jsonToCSV(rows);
  }
}
