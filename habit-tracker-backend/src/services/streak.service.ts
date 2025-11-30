import { EntryModel } from '../models/entry.model';
import { toUTCDateMidnight } from '../utils/date';
import mongoose from 'mongoose';

export class StreakService {
  static async computeStreaks(userId: string, habitId: string, options: {start?: Date, end?: Date, daysOfWeek?: number[]}) {
    const start = options.start ? toUTCDateMidnight(options.start) : new Date(0);
    const end = options.end ? toUTCDateMidnight(options.end) : toUTCDateMidnight(new Date());
    const entries = await EntryModel.find({
      habitId: new mongoose.Types.ObjectId(habitId),
      userId: new mongoose.Types.ObjectId(userId),
      date: { $gte: start, $lte: end },
      completed: true
    }).sort({ date: 1 }).lean();

    const daysSet = new Set(entries.map(e => toUTCDateMidnight(e.date).getTime()));
    const days = Array.from(daysSet).sort((a,b)=>a-b);

    const allowed = (ts: number) => {
      if (!options.daysOfWeek || options.daysOfWeek.length === 0) return true;
      const d = new Date(ts);
      return options.daysOfWeek.includes(d.getUTCDay());
    };

    let longest = 0;
    let current = 0;
    let prev = null;
    for (const ts of days) {
      if (!allowed(ts)) continue;
      if (prev === null) current = 1;
      else {
        const diffDays = Math.round((ts - prev) / (24*60*60*1000));
        if (diffDays === 1) current +=1;
        else if (diffDays >1) current =1;
      }
      if (current > longest) longest = current;
      prev = ts;
    }

    const todayTs = toUTCDateMidnight(new Date()).getTime();
    let currentStreak = 0;
    for (let i=0;; i++) {
      const ts = todayTs - i*24*60*60*1000;
      if (!allowed(ts)) continue;
      if (daysSet.has(ts)) currentStreak +=1;
      else break;
      if (i > days.length) break;
    }

    return { currentStreak, longest };
  }
}
