import { Component, OnInit } from '@angular/core';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  userHabitHistory: Date[] = [new Date()];

  constructor(private habit: HabitService) {}

  // ngOnInit() {
  //   this.habit.getDashboard().subscribe((res: any) => {
  //     this.chartData = {
  //       labels: res.week.labels,
  //       datasets: [{ data: res.week.values }]
  //     };
  //   });
  // }
  ngOnInit() {
  this.habit.getHabits().subscribe((res:any) => {
    const allHistory = res.map((h:any) => h.history);
    this.userHabitHistory = allHistory;
    console.log(res);
  });
}
}
