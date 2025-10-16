import { AsyncPipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';

import { FitnessService } from '../../core/services/fitness.service';
import { ProgressRingComponent } from '../../shared/components/progress-ring/progress-ring.component';

@Component({
  selector: 'app-fitness',
  standalone: true,
  imports: [AsyncPipe, NgIf, ProgressRingComponent],
  templateUrl: './fitness.component.html',
  styleUrl: './fitness.component.css'
})
export class FitnessComponent {
  private readonly fitnessService = inject(FitnessService);

  readonly summary$ = this.fitnessService.summary$;

  logWorkout(): void {
    this.fitnessService.logWorkout();
  }

  resetWeek(): void {
    this.fitnessService.resetWeek();
  }
}
