import { HabitModel, IHabit } from '../models/habit.model';
import mongoose from 'mongoose';

import { parseDay, toDayString } from '../utils/date';


function isSameDay(d1: Date, d2: Date) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

function calculateStreak(history: Date[]): number {
  history.sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  const today = new Date();

  for (const date of history) {
    const diff =
      (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);

    if (diff < 0) continue; // future dates

    if (Math.floor(diff) === streak) streak++;
    else break;
  }

  return streak;
}

export class HabitService {
  static async create(userId: string, data: Partial<IHabit>) {
    const habit = await HabitModel.create({ ...data, userId: new mongoose.Types.ObjectId(userId) });
    return habit;
  }

  static async list(userId: string) {
     const habits = await HabitModel.find({ userId }).sort({ createdAt: -1 }).lean();

  // Recalculate streak for each habit on fetch
  for (const h of habits) {
    h.streak = this.recalcStreak(h );
  }

  return habits;
  }

  static async getById(userId: string, id: string) {
    const habit = await HabitModel.findOne({ _id: id, userId });

  if (!habit) throw { status: 404, message: "Habit not found" };

  habit.streak = this.recalcStreak(habit);

  return habit;
  }

  static async update(userId: string, id: string, update: Partial<IHabit>) {
    return await HabitModel.findOneAndUpdate({ _id: id, userId }, update, { new: true });
  }

  static async remove(userId: string, id: string) {
    return await HabitModel.findOneAndDelete({ _id: id, userId });
  }

  // static async toggleHabit (habitId: string, userId: string) {
  //   const habit = await HabitModel.findOne({ _id: habitId, userId });

  //   if (!habit) throw new Error('Habit not found');

  //   const today = new Date();
  //   const history = habit.history || [];

  //   // Check if today's entry already exists
  //   const index = history.findIndex((h:any) => isSameDay(new Date(h), today));

  //   if (index !== -1) {
  //     // unmark today's completion
  //     history.splice(index, 1);
  //   } else {
  //     // mark completed
  //     history.push(today);
  //   }

  //   // Recalculate streak
  //   habit.streak = calculateStreak(history);
  //   habit.history = history;

  //   await habit.save();

  //   return { streak: habit.streak, history };
  // }

//   static async toggleHabit(habitId: string, userId: string) {
//   const habit = await HabitModel.findOne({ _id: habitId, userId });
//   if (!habit) throw new Error("Habit not found");

//   const today = new Date();
//   today.setHours(0,0,0,0);

//   const yesterday = new Date();
//   yesterday.setDate(yesterday.getDate() - 1);
//   yesterday.setHours(0,0,0,0);

//   const completedToday = habit.history.some(
//     d => new Date(d).getTime() === today.getTime()
//   );

//   if (!completedToday) {
//     // Complete
//     habit.history.push(today);

//     const completedYesterday = habit.history.some(
//       d => new Date(d).getTime() === yesterday.getTime()
//     );

//     habit.streak = completedYesterday ? habit.streak + 1 : 1;

//   } else {
//     // Undo
//     habit.history = habit.history.filter(
//       d => new Date(d).getTime() !== today.getTime()
//     );

//     habit.streak = HabitService.recalcStreak(habit);
//   }

//   await habit.save();
//   return habit;
// }

static async toggleHabit(habitId: string, userId: string, date: string) {
  const habit = await HabitModel.findOne({ _id: habitId, userId });
  if (!habit) throw new Error("Habit not found");

  // Step 1: Always derive today from client-sent date or fallback
  // const clientDayStr = new Date().toISOString().split("T")[0];
  const today = parseDay(date);
  console.log('Parsed today:',date, today);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  // Step 2: Convert history into local dates
  const historyDates = habit.history.map(d =>
    parseDay(toDayString(d))
  );

  const completedToday = historyDates.some(
    d => d.getTime() === today.getTime()
  );

  if (!completedToday) {
    // Push local date string
    habit.history.push(today);

    const completedYesterday = historyDates.some(
      d => d.getTime() === yesterday.getTime()
    );

    // habit.streak = completedYesterday ? habit.streak + 1 : 1;
    habit.streak= HabitService.recalcStreak(habit)

  } else {
    // Undo today
    habit.history = historyDates
      .filter(d => d.getTime() !== today.getTime())
      .map(d => parseDay(toDayString(d)));

    habit.streak = HabitService.recalcStreak(habit);
  }

  await habit.save();
  return habit;
}



// static recalcStreak(history: Date[]) {

//     if (!history.length) return 0;

//     // sort oldest → newest
//     const sorted = history
//       .map(d => new Date(d))
//       .sort((a, b) => a.getTime() - b.getTime());

//     let streak = 1;
//     for (let i = sorted.length - 1; i > 0; i--) {
//       const prev = sorted[i - 1];
//       const curr = sorted[i];

//       const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

//       if (diff === 1) streak++;  
//       else break;
//     }

//     return streak;
//   }

// static recalcStreak(history: Date[]) {
//   if (!history.length) return 0;

//   // convert & sort ascending
//   const sorted = history
//     .map(d => new Date(d))
//     .sort((a, b) => a.getTime() - b.getTime());

//   // ----------------------------
//   // 1. Calculate past streak
//   // ----------------------------
//   let streak = 1;

//   for (let i = sorted.length - 1; i > 0; i--) {
//     const prev = sorted[i - 1];
//     const curr = sorted[i];

//     const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

//     if (diff === 1) {
//       streak++;
//     } else {
//       break;
//     }
//   }

//   // ----------------------------
//   // 2. Check if streak breaks today
//   // ----------------------------
//   const lastDate = sorted[sorted.length - 1];
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const last = new Date(lastDate);
//   last.setHours(0, 0, 0, 0);

//   const gap = (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
//   console.log('gap', gap, last, today);
//   // If user skipped 1 or more days → reset streak
//   if (gap > 1) {
//     return 0;
//   }

//   return streak;
// }

static normalizeToLocalDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

static recalcStreak(habit: IHabit): number {
  if (!habit.history || habit.history.length === 0) return 0;

  // Normalize dates
  const history = habit.history
    .map(d => HabitService.normalizeToLocalDay(new Date(d)))
    .sort((a, b) => a.getTime() - b.getTime());

  if (habit.frequency === 'daily') {
    return this.calcDailyStreak(history);
  }

  if (habit.frequency === 'weekly') {
    console.log('recalcStreak for weekly habit', habit._id, habit.currentWeekProgress);
    return this.calcWeeklyStreak(history, habit.weeklyTarget || 1, habit);
  }

  return 0;
}
private static calcDailyStreak(history: Date[]) {
  let streak = 1;

  for (let i = history.length - 1; i > 0; i--) {
    const curr = history[i];
    const prev = history[i - 1];

    const diffDays =
      (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays === 1) streak++;
    else break;
  }

  //2. Check if streak breaks today
  // ----------------------------
  const lastDate = history[history.length - 1];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const last = new Date(lastDate);
  last.setHours(0, 0, 0, 0);

  const gap = (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);

  // If user skipped 1 or more days → reset streak
  if (gap > 1) {
    return 0;
  }

  return streak;
}


private static getWeekKey(date: Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);

  const day = d.getDay() || 7;      // Sunday=7
  d.setDate(d.getDate() - day + 1); // move to Monday

  return `${d.getFullYear()}-W${this.getWeekNumber(d)}`;
}

private static getWeekNumber(d: Date): number {
  const date = new Date(d.getTime());
  date.setHours(0, 0, 0, 0);

  // Thursday of current week always in same week-number year
  date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));

  const week1 = new Date(date.getFullYear(), 0, 4);

  return (
    1 +
    Math.round(
      ((date.getTime() - week1.getTime()) / 86400000 -
        3 +
        ((week1.getDay() + 6) % 7)) /
        7
    )
  );
}
private static getISOWeeksInYear(year: number): number {
  const d = new Date(Date.UTC(year, 11, 31));
  const dayOfWeek = d.getUTCDay();
  // ISO years have 52 or 53 weeks
  return dayOfWeek === 4 || (dayOfWeek === 3 && isLeapYear(year)) ? 53 : 52;

  function isLeapYear(y: number) {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  }
}

private static getPreviousWeekKey(key: string): string {
  const [yearStr, weekStr] = key.split("-W");
  let year = Number(yearStr);
  let week = Number(weekStr);

  if (week > 1) {
    week--;
  } else {
    year--;
    week = this.getISOWeeksInYear(year); // 52 or 53
  }

  return `${year}-W${String(week).padStart(2, '0')}`;
}

private static calcWeeklyStreak(history: Date[], target: number, habit: IHabit) {
  // Build map: weekKey → completionCount
  const weekMap: Record<string, number> = {};

  history.forEach(date => {
    const key = this.getWeekKey(date);
    weekMap[key] = (weekMap[key] || 0) + 1;
  });

  // Convert map to sorted list of week keys (newest last)


  const sortedWeeks = Object.keys(weekMap).sort();

  // let streak = 0;

  // // Traverse backwards for consecutive successful weeks
  // for (let i = sortedWeeks.length - 1; i >= 0; i--) {
  //   const weekKey = sortedWeeks[i];
  //   const count = weekMap[weekKey];

  //   if (count >= target) {
  //     streak++;
  //   } else {
  //     break;
  //   }
  // }
  // const currentWeekProgress = weekMap[sortedWeeks[sortedWeeks.length - 1]] || 0;
  // // console.log('Weekly progress for habit', habit._id, ':', currentWeekProgress);
  // habit.currentWeekProgress = currentWeekProgress;

   // --------- CORE LOGIC STARTS HERE ----------
  let streak = 0;
  const currentWeekKey = this.getWeekKey(new Date());

  // Step 1: Decide where we START the streak checking
  // If current week is fully completed -> start from current week
  // Otherwise -> start from previous week
  let cursor = weekMap[currentWeekKey] >= target
    ? currentWeekKey
    : this.getPreviousWeekKey(currentWeekKey);

  // Step 2: Count backwards while weeks are consecutive & fully completed
  while (true) {
    if (!weekMap[cursor]) break;             // Week missing → break streak
    if (weekMap[cursor] < target) break;     // Not fully completed → break

    streak++;                                // Valid streak week

    cursor = this.getPreviousWeekKey(cursor); // Move backwards
  }



    

   habit.currentWeekProgress = weekMap[currentWeekKey] || 0;
  return streak;
}


 // ----------------------------------------------------------
  // GET calendar entries for habit
  // ----------------------------------------------------------
  static async getEntries(
    habitId: string,
    start: string,
    end: string,
    userId: string | undefined
  ) {
    const habit = await HabitModel.findOne({
      _id: habitId,
      userId
    });

    if (!habit) throw { status: 404, message: "Habit not found" };

    // history[] contains dates of completion
    const entries: any[] = [];

    const startDate = new Date(start);
    const endDate = new Date(end);

    for (
      let d = new Date(startDate);
      d <= endDate;
      d.setDate(d.getDate() + 1)
    ) {
      const dayStr = d.toISOString().substring(0, 10);

      entries.push({
        date: dayStr,
        completed: habit.history.some(
          (x: Date) => new Date(x).toISOString().substring(0, 10) === dayStr
        ),
        Name: habit.title
      });
    }

    return entries;
  }

  // ----------------------------------------------------------
  // CREATE or UPDATE day entry
  // ----------------------------------------------------------
  static async upsertEntry(
    habitId: string,
    userId: string | undefined,
    date: string,
    completed: boolean,
    notes: string
  ) {
    const habit = await HabitModel.findOne({
      _id: habitId,
      userId
    });

    if (!habit) throw { status: 404, message: 'Habit not found' };

    const dayStr = new Date(date).toISOString().substring(0, 10);

    // Remove if exists (for undo)
    habit.history = habit.history.filter(
      (d: Date) => d.toISOString().substring(0, 10) !== dayStr
    );

    // Add if completed
    if (completed) {
      habit.history.push(new Date(dayStr));
    }

    // Always recalc streak
    habit.streak = HabitService.recalcStreak(habit);

    await habit.save();

    return { date: dayStr, completed };
  }

  // ----------------------------------------------------------
  // HEATMAP (7-day or full range)
  // ----------------------------------------------------------
  static async getHeatmap(
    userId: string | undefined,
    start: string,
    end: string
  ) {
    const habits = await HabitModel.find({ userId });

    const startDate = new Date(start);
    const endDate = new Date(end);

    const results: any[] = [];

    for (
      let d = new Date(startDate);
      d <= endDate;
      d.setDate(d.getDate() + 1)
    ) {
      const dayStr = d.toISOString().substring(0, 10);

      const count = habits.filter(h =>
        h.history.some(
          (x: Date) => x.toISOString().substring(0, 10) === dayStr
        )
      ).length;

      results.push({ date: dayStr, count });
    }

    return results;
  }



}
