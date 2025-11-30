import { Component, EventEmitter, Output } from '@angular/core';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-create-habit-modal',
  templateUrl: './create-habit-modal.component.html',
  styleUrls: ['./create-habit-modal.component.css']
})
export class CreateHabitModalComponent {

  @Output() close = new EventEmitter();
  @Output() saved = new EventEmitter();

  errorMessage = "";

  closeModal() {
    this.close.emit();
  }
  // PREDEFINED CATEGORY → HABIT MAPPING
  predefined:Record<string, string[]> = {
    "Fitness": ["Walking", "Running", "Yoga", "Gym Workout"],
    "Health": ["Drink 2L Water", "Sleep by 11 PM", "No Sugar"],
    "Learning": ["Read 10 pages", "Study 1 hour", "Practice Coding"],
    "Career": ["Apply to 2 jobs", "Update Resume", "Write LinkedIn post"]
  } ;

  categories = Object.keys(this.predefined);

  habitNames: string[] = [];

  selectedCategory: string = "";
  selectedHabit = "";

  customCategory = "";
  customHabit = "";

  frequency = "daily";
  weeklyTarget = 1; // if weekly

  constructor(private habitService: HabitService) {}

  onCategoryChange() {
    if (this.selectedCategory === "custom") {
      this.habitNames = [];
      this.selectedHabit = "";
      return;
    }

    this.habitNames = this.selectedCategory? this.predefined[this.selectedCategory] : [];
    this.selectedHabit = this.habitNames[0];
  }

  create() {
    const finalCategory =
      this.selectedCategory === "custom" ? this.customCategory : this.selectedCategory;

    const finalHabit =
      this.selectedHabit === "custom" ? this.customHabit : this.selectedHabit;

    if (!finalCategory || !finalHabit) {
      this.errorMessage = "Please fill all fields";
      return;
    }

    const payload:any = {
      title: finalHabit,
      category: finalCategory,
      frequency: this.frequency
    };

    if (this.frequency === 'weekly') payload.weeklyTarget = Number(this.weeklyTarget) || 1;

    this.habitService.createHabit(payload).subscribe({
      next: () => {
        this.saved.emit();
        this.close.emit();
      },
      error: err => {
        alert(err.error?.message || "Error creating habit");
      }
    });
  }
}
