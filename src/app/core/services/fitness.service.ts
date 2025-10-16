import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { FitnessSummary } from '../models/fitness.model';

@Injectable({ providedIn: 'root' })
export class FitnessService {
  private readonly storageKey = 'homeops_fitness';
  private readonly summarySubject = new BehaviorSubject<FitnessSummary>(this.loadInitial());
  readonly summary$ = this.summarySubject.asObservable();

  get summary(): FitnessSummary {
    return this.summarySubject.value;
  }

  logWorkout(): void {
    const updated: FitnessSummary = {
      ...this.summary,
      workoutsCompleted: this.summary.workoutsCompleted + 1,
      streak: this.summary.workoutsCompleted + 1 >= this.summary.weeklyGoal
        ? this.summary.streak + 1
        : this.summary.streak
    };

    this.updateSummary(updated);
  }

  resetWeek(): void {
    this.updateSummary({ ...this.summary, workoutsCompleted: 0 });
  }

  restoreDefaults(): void {
    this.updateSummary(this.defaultSummary());
  }

  private updateSummary(summary: FitnessSummary): void {
    this.summarySubject.next(summary);
    if (this.isBrowser()) {
      localStorage.setItem(this.storageKey, JSON.stringify(summary));
    }
  }

  private loadInitial(): FitnessSummary {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          return JSON.parse(stored) as FitnessSummary;
        } catch {
          /* ignore */
        }
      }
    }

    return this.defaultSummary();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }

  private defaultSummary(): FitnessSummary {
    return {
      weeklyGoal: 4,
      workoutsCompleted: 2,
      streak: 3
    };
  }
}
