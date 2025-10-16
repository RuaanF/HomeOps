export interface FinanceSummary {
  category: string;
  budget: number;
  spent: number;
}

export interface FinanceDataset {
  income: number;
  expenses: number;
  summaries: FinanceSummary[];
}
