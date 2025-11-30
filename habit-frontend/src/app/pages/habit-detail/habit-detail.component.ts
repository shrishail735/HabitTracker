// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { HabitService } from '../../services/habit.service';

// @Component({
//   selector: 'app-habit-detail',
//   templateUrl: './habit-detail.component.html'
// })
// export class HabitDetailComponent implements OnInit {
//   habit: any;

//   constructor(
//     private route: ActivatedRoute,
//     private habitService: HabitService
//   ) {}

//   ngOnInit() {
//     const id = this.route.snapshot.params['id'];
//     this.habitService.getHabitDetail(id).subscribe((res: any) => {
//       this.habit = res;
//     });
//   }
// }

import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HabitService } from '../../services/habit.service';
import { DateUtils } from '../../utils/date-utils';
import { environment } from 'src/environments/environment';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-habit-detail',
  templateUrl: './habit-detail.component.html',
  styleUrls: ['./habit-detail.component.css']
})
export class HabitDetailComponent implements OnInit {
  id = '';
  habit: any = null;
  entries: any[] = [];
  monthDays: Date[] = [];
  year = new Date().getFullYear();
  month = new Date().getMonth(); // current month index
  loading = false;

  // tooltip
  tooltipText = '';
  tooltipX = 0;
  tooltipY = 0;
  showTooltip = false;

  @ViewChild('streakCounter', { static: false }) streakEl?: ElementRef;
DateUtils = DateUtils;

  constructor(
    private route: ActivatedRoute,
    private habitService: HabitService,
    private auth:AuthService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    if (!this.id) return;
    this.loadAll();
  }

  async loadAll() {
    this.loading = true;
    await this.loadHabit();
    await this.loadEntriesForMonth(this.year, this.month);
    this.loading = false;
  }

  async loadHabit() {
    try {
      const h: any = await this.habitService.getHabitDetail(this.id).toPromise();
      // backend may return { data: habit } or habit
      this.habit = h?.data ?? h;
    } catch (err) {
      console.error('loadHabit', err);
    }
  }

  async loadEntriesForMonth(year: number, month: number) {
        this.monthDays = DateUtils.daysInMonth(year, month);
      const startDateUTC = new Date(Date.UTC(year, month, 1));
  const endDateUTC = new Date(Date.UTC(year, month + 1, 0)); // last day of month

  const start = startDateUTC.toISOString().split('T')[0]; // YYYY-MM-DD
  const end = endDateUTC.toISOString().split('T')[0];

  try {
    const en: any = await this.habitService
      .getEntries(this.id, start, end)
      .toPromise();

    this.entries = en?.data ?? en ?? [];
  } catch (err) {
    console.error('loadEntriesForMonth', err);
  }
    // this.monthDays = DateUtils.daysInMonth(year, month);
    // const start = new Date(year, month, 1).toISOString().split('T')[0];
    // const end = new Date(year, month, this.monthDays.length).toISOString().split('T')[0];
    // try {
    //   const en: any = await this.habitService.getEntries(this.id, start, end).toPromise();
    //   this.entries = en?.data ?? en ?? [];
    // } catch (err) {
    //   console.error('loadEntriesForMonth', err);
    // }
  }

  // Returns entry object or undefined
  getEntryFor(date: Date) {
    // const y = date.getFullYear();
    // const m = String(date.getMonth() + 1).padStart(2, '0');
    // const d = String(date.getDate()).padStart(2, '0');
    const key = DateUtils.dayToString(date);
    console.log('Getting entry for key:', key);
    return this.entries.find((e: any) => (e.date || '').startsWith(key));
  }

  isCompleted(date: Date) {

    const e = this.getEntryFor(date);
        console.log('isCompleted check for date:', date, e);
    return !!e?.completed;
  }

  async toggleDay(date: Date) {
    const dayStr = DateUtils.dayToString(date);
    // If it's today and already completed, this performs undo (backend will handle)
    try {
      const res: any = await this.habitService.upsertEntry(this.id, { date: dayStr, completed: !this.isCompleted(date), notes: '' }).toPromise();
      // backend returns updated entry or habit; reload month to reflect change
      await this.loadEntriesForMonth(this.year, this.month);
      await this.loadHabit(); // streak recalculated on fetch
      // animate streak if it increased
      this.animateStreak();
    } catch (err) {
      console.error('toggleDay', err);
    }
  }

  // Show tooltip on mouse events from template
  onHoverDay(event: MouseEvent, date: Date) {
    const e = this.getEntryFor(date);
    this.tooltipText = `${DateUtils.dayLabel(date)} — ${e?.completed ? 'Completed' : 'Not completed'}${e?.notes ? (' — ' + e.notes) : ''}`;
    this.tooltipX = event.clientX + 12;
    this.tooltipY = event.clientY + 12;
    this.showTooltip = true;
  }
  onLeaveDay() {
    this.showTooltip = false;
  }

  // navigation
  async prevMonth() { if (this.month === 0) { this.month = 11; this.year--; } else this.month--; await this.loadEntriesForMonth(this.year, this.month); }
  async nextMonth() { if (this.month === 11) { this.month = 0; this.year++; } else this.month++; await this.loadEntriesForMonth(this.year, this.month); }

  // simple streak pulse animation using native DOM manip
  animateStreak() {
    if (!this.streakEl) return;
    const el = this.streakEl.nativeElement as HTMLElement;
    el.animate([
      { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,0,0,0)' },
      { transform: 'scale(1.12)', boxShadow: '0 10px 30px rgba(34,197,94,0.18)' },
      { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,0,0,0)' }
    ], { duration: 600, easing: 'cubic-bezier(.2,.9,.3,1)' });
  }

  // Weekly completion data for chart
  async getWeeklyCompletion() {
    const start = new Date();
    start.setDate(start.getDate() - 6); // last 7 days
    const startStr = DateUtils.toDayString(start);
    const endStr = DateUtils.todayDayString();
    try {
      const res: any = await this.habitService.getHeatmap(startStr, endStr).toPromise();
      // returns array { date, count } — transform for chart
      return res.map((r: any) => ({ x: r.date, y: r.count }));
    } catch (err) {
      console.error('getWeeklyCompletion', err);
      return [];
    }
  }

  // export CSV util calls backend endpoint
  exportCSV() {
    // window.open(`${environment.apiUrl}/users/export?start=${this.monthDays[0].toISOString().slice(0,10)}&end=${this.monthDays[this.monthDays.length-1].toISOString().slice(0,10)}`, '_blank');

    // const csv =  this.auth.getCsv(this.monthDays[0].toISOString().slice(0,10), this.monthDays[this.monthDays.length-1].toISOString().slice(0,10)).subscribe();
    // // window.open(csv, '_blank');
    // console.log("CSV data", csv);

     const start = DateUtils.dayToString(this.monthDays[0]);
  const end = DateUtils.dayToString(this.monthDays[this.monthDays.length-1]);

  this.auth.getCsv(start, end, this.id).subscribe((blob) => {
    const a = document.createElement('a');
    const url = window.URL.createObjectURL(blob);

    a.href = url;
    a.download = 'entries.csv';
    a.click();

    window.URL.revokeObjectURL(url);
     });
  }
  
}

