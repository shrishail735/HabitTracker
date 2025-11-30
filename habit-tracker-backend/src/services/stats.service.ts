import { EntryModel } from '../models/entry.model';
import { toUTCDateMidnight } from '../utils/date';
import mongoose from 'mongoose';
import { StreakService } from './streak.service';

export class StatsService {
  static async heatmap(userId: string, start: Date, end: Date) {
    const s = toUTCDateMidnight(start);
    const e = toUTCDateMidnight(end);

    const pipeline = [
      { $match: { userId: new mongoose.Types.ObjectId(userId), date: { $gte: s, $lte: e }, completed: true } },
      { $group: { _id: '$date', count: { $sum: 1 } } },
      { $project: { date: '$_id', count: 1, _id: 0 } },
      { $sort: { date: 1 } }
    ];
    const result = await EntryModel.aggregate(pipeline);
    return result.map((r:any)=>({ date: toUTCDateMidnight(r.date).toISOString().slice(0,10), count: r.count }));
  }

  static async weeklyCompletion(userId: string, start: Date, end: Date) {
    const s = toUTCDateMidnight(start);
    const e = toUTCDateMidnight(end);
    const pipeline = [
      { $match: { userId: new mongoose.Types.ObjectId(userId), date: { $gte: s, $lte: e } } },
      { $project: { weekStart: { $dateToString: { format: '%Y-%m-%d', date: { $dateTrunc: { date: '$date', unit: 'week' } } } }, completed: 1 } },
      { $group: { _id: '$weekStart', total: { $sum: 1 }, completedCount: { $sum: { $cond: ['$completed', 1, 0] } } } },
      { $sort: { _id: 1 } }
    ];
    const res = await EntryModel.aggregate(pipeline);
    return res.map((r:any)=>({ weekStart: r._id, completionRate: r.total ? r.completedCount / r.total : 0 }));
  }

  static async streaks(userId: string, habitId: string, daysOfWeek?: number[]) {
    return await StreakService.computeStreaks(userId, habitId, { daysOfWeek });
  }
}
