import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';

import { FinanceService } from '../../core/services/finance.service';

@Component({
  selector: 'app-finance',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf],
  templateUrl: './finance.component.html',
  styleUrl: './finance.component.css'
})
export class FinanceComponent {
  private readonly financeService = inject(FinanceService);

  readonly finance$ = this.financeService.loadFinance();

  trackByCategory(_: number, item: { category: string }): string {
    return item.category;
  }

  percentage(spent: number, budget: number): number {
    if (!budget) {
      return 0;
    }

    return Math.min(100, Math.round((spent / budget) * 100));
  }
}
