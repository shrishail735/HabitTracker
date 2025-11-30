import { Component, Input, OnInit } from '@angular/core';
import { HabitService } from 'src/app/services/habit.service';
import { DateUtils } from 'src/app/utils/date-utils';

@Component({
  selector: 'habit-card',
  templateUrl: './habit-card.component.html',
  styleUrls: ['./habit-card.component.css']
})
export class HabitCardComponent implements OnInit {

  constructor(private habitService : HabitService){}
  private hhabit: any;
  @Input() get habit() {
    return this.hhabit;
  }
  set habit(val: any) {
    this.hhabit = val;
    if (this.habit.frequency === 'weekly') {
      // this.setProgress();
    }
  }
  get weeklyCount () {
    return this.habit.currentWeekProgress || 0;
  };
  get weeklyPercent() {
    return Math.min(100, (this.weeklyCount / this.habit.weeklyTarget) * 100);
  };

  ngOnInit() {
    // if (this.habit.frequency === 'weekly') {
    //   this.setProgress();
    // }
  }

  // setProgress() {
  //   this.weeklyCount = this.habit.currentWeekProgress || 0;
  //   this.weeklyPercent = Math.min(100, (this.weeklyCount / this.habit.weeklyTarget) * 100);
  // }
  // calculateWeeklyProgress() {
  //   const today = new Date();
  //   const week = this.getISOWeek(today);

  //   this.weeklyCount = this.habit.history.filter((e: any) => {
  //     const d = new Date(e.date);
  //     return this.getISOWeek(d) === week && e.completed;
  //   }).length;

  //   this.weeklyPercent = Math.min(100, (this.weeklyCount / this.habit.weeklyTarget) * 100);
  // }

  // getISOWeek(date: Date) {
  //   const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  //   const day = d.getUTCDay() || 7;
  //   d.setUTCDate(d.getUTCDate() + 4 - day);
  //   const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  //   return Math.ceil((((d as any) - (yearStart as any)) / 86400000 + 1) / 7);
  // }

  isCompletedToday(habit: any): boolean {
      const today = new Date();
      today.setHours(0,0,0,0);
      console.log('Today:', today, habit.history);
      return habit.history.some(
        (d: string) => DateUtils.parseDay(d).setHours(0,0,0,0) === today.getTime()
      );
    }
  
    toggle(h: any) {
      this.habitService.toggleHabit(h._id, h.userId).subscribe((res: any) => {
        const updated = res.data || res;
        Object.assign(h, updated); // sync UI instantly
      });
    }
}
