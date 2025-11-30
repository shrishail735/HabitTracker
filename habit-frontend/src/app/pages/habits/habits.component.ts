import { Component, OnInit } from '@angular/core';
import { HabitService } from '../../services/habit.service';
import { DateUtils } from 'src/app/utils/date-utils';

@Component({
  selector: 'app-habits',
  templateUrl: './habits.component.html',
  styleUrls: ['./habits.component.css']
})
export class HabitsComponent implements OnInit {

  habits: any[] = [];
  loading = false;

  constructor(private habit: HabitService) {}

  ngOnInit() {
    this.load();
  }

  showModal = false;

openCreateModal() {
  this.showModal = true;
}

closeCreateModal() {
  this.showModal = false;
}

  load() {
    this.loading = true
    this.habit.getHabits().subscribe((res: any) => {
      this.habits = res.data || res;  // handle both formats
      this.loading = false;
    });
  }

  // Check if today's date exists in history
  isCompletedToday(habit: any): boolean {
    const today = new Date();
    today.setHours(0,0,0,0);
    console.log('Today:', today, habit.history);
    return habit.history.some(
      (d: string) => DateUtils.parseDay(d).setHours(0,0,0,0) === today.getTime()
    );
  }

  toggle(h: any) {
    this.habit.toggleHabit(h._id, h.userId).subscribe((res: any) => {
      const updated = res.data || res;
      Object.assign(h, updated); // sync UI instantly
    });
  }
}
