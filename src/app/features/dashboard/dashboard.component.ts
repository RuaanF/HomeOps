import { AsyncPipe, DatePipe, DecimalPipe, NgFor, NgIf, SlicePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { TaskService } from '../../core/services/task.service';
import { FitnessService } from '../../core/services/fitness.service';
import { FinanceService } from '../../core/services/finance.service';
import { SummaryCardComponent } from '../../shared/components/summary-card/summary-card.component';
import { ProgressRingComponent } from '../../shared/components/progress-ring/progress-ring.component';
import { Task } from '../../core/models/task.model';
import { FinanceDataset } from '../../core/models/finance.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    SummaryCardComponent,
    ProgressRingComponent,
    AsyncPipe,
    DatePipe,
    DecimalPipe,
    NgFor,
    NgIf,
    SlicePipe
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private readonly taskService = inject(TaskService);
  private readonly fitnessService = inject(FitnessService);
  private readonly financeService = inject(FinanceService);

  readonly today = signal(new Date());

  readonly tasks = toSignal(this.taskService.tasks$, { initialValue: this.taskService.tasks });
  readonly fitness$ = this.fitnessService.summary$;
  readonly finance$ = this.financeService.loadFinance();

  readonly dueSoonCount = computed(() =>
    this.tasks().filter(task => this.isDueSoon(task) && task.status !== 'Completed').length
  );

  readonly completedRatio = computed(() => {
    const tasks = this.tasks();
    if (!tasks.length) {
      return 0;
    }
    const completed = tasks.filter(task => task.status === 'Completed').length;
    return Math.round((completed / tasks.length) * 100);
  });

  private isDueSoon(task: Task): boolean {
    const today = new Date(this.today().toISOString().slice(0, 10));
    const due = new Date(task.dueDate);
    const diff = due.getTime() - today.getTime();
    return diff <= 2 * 24 * 3600 * 1000 && diff >= -24 * 3600 * 1000;
  }

  totalSpent(dataset: FinanceDataset | null): number {
    if (!dataset) {
      return 0;
    }

    return dataset.summaries.reduce((sum, item) => sum + item.spent, 0);
  }
}
