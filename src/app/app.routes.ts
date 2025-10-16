import { Routes } from '@angular/router';

import { DashboardComponent } from './features/dashboard/dashboard.component';
import { TasksComponent } from './features/tasks/tasks.component';
import { FinanceComponent } from './features/finance/finance.component';
import { FitnessComponent } from './features/fitness/fitness.component';
import { JournalComponent } from './features/journal/journal.component';
import { SettingsComponent } from './features/settings/settings.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'tasks', component: TasksComponent },
  { path: 'finance', component: FinanceComponent },
  { path: 'fitness', component: FitnessComponent },
  { path: 'journal', component: JournalComponent },
  { path: 'settings', component: SettingsComponent },
  { path: '**', redirectTo: '' }
];
