import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class HabitService {
  constructor(private api: ApiService) {}

  createHabit(data: any) {
    return this.api.post('/habits', data);
  }

  getHabits() {
    return this.api.get('/habits');
  }

  toggleHabit(habitId: string,userId:string) {
    return this.api.patch(`/habits/${habitId}/toggle`, { userId, 
  date: new Date().toISOString().split("T")[0] // gives “2025-03-12”
} );
  }

  getHabitDetail(id: string) {
    return this.api.get(`/habits/${id}`);
  }

   getEntries(habitId: string, start: string, end: string) {
    return this.api.get(
      `/habits/${habitId}/entries?start=${start}&end=${end}`
    );
  }

  /** Create/update a single day entry */
  upsertEntry(habitId: string, data: any) {
    this.UpsertInEntries(habitId, data);
    return this.api.post(
      `/habits/${habitId}/entries`,
      data
    );
  }

  UpsertInEntries(habitId: string, data: any) {
return this.api.post(
      `/entries/${habitId}/entries`,
      data
    ).subscribe();
  }

  /** Weekly heatmap data */
  getHeatmap(start: string, end: string) {
    return this.api.get(
      `/habits/heatmap?start=${start}&end=${end}`
    );
  }

}
