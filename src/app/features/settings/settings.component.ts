import { AsyncPipe, NgIf, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { SettingsService } from '../../core/services/settings.service';
import { TaskService } from '../../core/services/task.service';
import { FitnessService } from '../../core/services/fitness.service';
import { JournalService } from '../../core/services/journal.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [AsyncPipe, NgIf, TitleCasePipe],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  private readonly settingsService = inject(SettingsService);
  private readonly taskService = inject(TaskService);
  private readonly fitnessService = inject(FitnessService);
  private readonly journalService = inject(JournalService);

  readonly settings$ = this.settingsService.state$;

  toggleTheme(): void {
    this.settingsService.toggleTheme();
  }

  resetData(): void {
    this.taskService.reset();
    this.fitnessService.restoreDefaults();
    this.journalService.reset();
  }

  resetPreferences(): void {
    this.settingsService.reset();
  }
}
