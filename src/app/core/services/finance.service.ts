import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

import { FinanceDataset } from '../models/finance.model';

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private readonly data$: Observable<FinanceDataset>;

  constructor(private readonly http: HttpClient) {
    this.data$ = this.http
      .get<FinanceDataset>('assets/data/finance.json')
      .pipe(shareReplay(1));
  }

  loadFinance(): Observable<FinanceDataset> {
    return this.data$;
  }
}
